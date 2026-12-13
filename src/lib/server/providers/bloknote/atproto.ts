/**
 * Read-only AT Protocol client for public Bloknote records (#529).
 *
 * Resolves a handle (or DID) to the account's PDS following the atproto identity spec
 * (https://atproto.com/specs/handle, https://atproto.com/specs/did), then pages through
 * `com.atproto.repo.listRecords` for one collection. No sign-in: Bloknote ticks are public
 * today. Errors use fixed messages; upstream bodies never reach logs or sync state.
 */
import { resolveTxt } from 'node:dns/promises';

export const TICK_COLLECTION = 'org.bloknote.logbook.tick';

export type FetchLike = (url: string, init?: RequestInit) => Promise<Response>;
export type TxtResolver = (hostname: string) => Promise<string[][]>;

export type AtprotoRecord = { uri: string; cid?: string; value: unknown };

export type AtprotoIdentity = { did: string; handle: string | null; pds: string };

const HANDLE_RE =
	/^([a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/;
const DID_RE = /^did:(plc:[a-z2-7]{24}|web:[a-zA-Z0-9.-]+(%3A\d+)?)$/;
const PAGE_LIMIT = 100;
/** Hard stop so a misbehaving PDS cursor can never loop forever. */
const MAX_PAGES = 500;

export class AtprotoError extends Error {
	constructor(message: string) {
		super(message);
		this.name = 'AtprotoError';
	}
}

/** Accepts `alice.example.com`, `@alice.example.com`, or a bare DID. */
export function normaliseActor(raw: string): { did: string } | { handle: string } {
	const value = raw.trim().replace(/^@/, '');
	if (DID_RE.test(value)) return { did: value };
	const handle = value.toLowerCase();
	if (!HANDLE_RE.test(handle)) throw new AtprotoError('Bloknote handle is not a valid handle');
	return { handle };
}

async function getJson(fetchImpl: FetchLike, url: string, failure: string): Promise<unknown> {
	let res: Response;
	try {
		res = await fetchImpl(url, { headers: { accept: 'application/json' } });
	} catch {
		throw new AtprotoError(failure);
	}
	if (!res.ok) throw new AtprotoError(failure);
	try {
		return JSON.parse(await res.text());
	} catch {
		throw new AtprotoError(failure);
	}
}

/** Handle → DID: DNS TXT `_atproto.<handle>` first, then HTTPS `/.well-known/atproto-did`. */
export async function resolveHandle(
	handle: string,
	deps: { fetch: FetchLike; resolveTxt?: TxtResolver }
): Promise<string> {
	const txt = deps.resolveTxt ?? resolveTxt;
	try {
		const records = await txt(`_atproto.${handle}`);
		const dids = records
			.map((chunks) => chunks.join(''))
			.filter((r) => r.startsWith('did='))
			.map((r) => r.slice(4).trim());
		if (dids.length === 1 && DID_RE.test(dids[0])) return dids[0];
	} catch {
		// Fall through to the HTTPS method.
	}
	let res: Response;
	try {
		res = await deps.fetch(`https://${handle}/.well-known/atproto-did`);
	} catch {
		throw new AtprotoError('Could not resolve the Bloknote handle');
	}
	if (!res.ok) throw new AtprotoError('Could not resolve the Bloknote handle');
	const did = (await res.text()).trim();
	if (!DID_RE.test(did)) throw new AtprotoError('Could not resolve the Bloknote handle');
	return did;
}

type DidDocument = {
	id?: unknown;
	alsoKnownAs?: unknown;
	service?: unknown;
};

/** Pure: pick the `#atproto_pds` endpoint and verified handle from a DID document. */
export function parseDidDocument(
	did: string,
	doc: unknown
): { pds: string; handles: string[] } | null {
	if (!doc || typeof doc !== 'object') return null;
	const d = doc as DidDocument;
	if (d.id !== did) return null;
	const services = Array.isArray(d.service) ? d.service : [];
	const pds = services.find(
		(s): s is { id: string; type: string; serviceEndpoint: string } =>
			!!s &&
			typeof s === 'object' &&
			typeof (s as { id?: unknown }).id === 'string' &&
			((s as { id: string }).id === '#atproto_pds' ||
				(s as { id: string }).id === `${did}#atproto_pds`) &&
			(s as { type?: unknown }).type === 'AtprotoPersonalDataServer' &&
			typeof (s as { serviceEndpoint?: unknown }).serviceEndpoint === 'string'
	);
	if (!pds) return null;
	let endpoint: URL;
	try {
		endpoint = new URL(pds.serviceEndpoint);
	} catch {
		return null;
	}
	if (endpoint.protocol !== 'https:') return null;
	const handles = (Array.isArray(d.alsoKnownAs) ? d.alsoKnownAs : [])
		.filter((a): a is string => typeof a === 'string' && a.startsWith('at://'))
		.map((a) => a.slice(5).toLowerCase());
	return { pds: endpoint.origin, handles };
}

export function didDocumentUrl(did: string): string {
	if (did.startsWith('did:plc:')) return `https://plc.directory/${did}`;
	// did:web:<host>[%3A<port>] → https://<host>[:<port>]/.well-known/did.json
	const host = decodeURIComponent(did.slice('did:web:'.length));
	return `https://${host}/.well-known/did.json`;
}

/** Handle or DID → verified DID + PDS origin. A handle must round-trip via `alsoKnownAs`. */
export async function resolveIdentity(
	actor: string,
	deps: { fetch: FetchLike; resolveTxt?: TxtResolver }
): Promise<AtprotoIdentity> {
	const parsed = normaliseActor(actor);
	const did = 'did' in parsed ? parsed.did : await resolveHandle(parsed.handle, deps);
	const doc = await getJson(
		deps.fetch,
		didDocumentUrl(did),
		'Could not load the Bloknote account identity'
	);
	const info = parseDidDocument(did, doc);
	if (!info) throw new AtprotoError('Bloknote account identity has no usable PDS');
	if ('handle' in parsed && !info.handles.includes(parsed.handle)) {
		throw new AtprotoError('Bloknote handle does not match its account identity');
	}
	return {
		did,
		handle: 'handle' in parsed ? parsed.handle : (info.handles[0] ?? null),
		pds: info.pds
	};
}

/**
 * Every record in one collection. Throws (fixed message) on any failed page so callers
 * never reconcile against a partial pull.
 */
export async function listAllRecords(
	identity: AtprotoIdentity,
	collection: string,
	deps: { fetch: FetchLike }
): Promise<AtprotoRecord[]> {
	const out: AtprotoRecord[] = [];
	let cursor: string | null = null;
	for (let page = 0; page < MAX_PAGES; page++) {
		const url = new URL('/xrpc/com.atproto.repo.listRecords', identity.pds);
		url.searchParams.set('repo', identity.did);
		url.searchParams.set('collection', collection);
		url.searchParams.set('limit', String(PAGE_LIMIT));
		if (cursor) url.searchParams.set('cursor', cursor);
		const body = (await getJson(
			deps.fetch,
			url.toString(),
			'Could not list Bloknote ticks from the account PDS'
		)) as { records?: unknown; cursor?: unknown };
		if (!Array.isArray(body.records)) {
			throw new AtprotoError('Could not list Bloknote ticks from the account PDS');
		}
		for (const r of body.records) {
			if (r && typeof r === 'object' && typeof (r as AtprotoRecord).uri === 'string') {
				out.push(r as AtprotoRecord);
			}
		}
		const next = typeof body.cursor === 'string' && body.cursor ? body.cursor : null;
		if (!next || body.records.length === 0 || next === cursor) return out;
		cursor = next;
	}
	throw new AtprotoError('Bloknote tick listing did not finish');
}
