/**
 * Country, crag, and sector for OSM-linked Bloknote ticks (#529).
 *
 * OSM route tags don't say where a route is. Bloknote publishes its worked-out place tree as
 * small static files, so we read only the ones a logbook needs:
 *   osm-index/<type>-<id % 1024>.json   OSM ID → slug (`europe/france/…/beru/a-toute-vapeur`)
 *   world/<slug>/data.json              one node, down to four slug segments
 *   world/<slug>/subtree.json           every deeper node, keyed by the slug below that one
 *
 * This is optional detail: nothing here throws. A failure stops lookups for this sync and
 * keeps whatever is already cached.
 */
import type { FetchLike } from './atproto';
import { osmKey, type OsmElementRef } from './osm';

export const BLOKNOTE_API = 'https://bloknote.org/api';
/** Places rarely move, so a known location is kept for a month. */
export const LOCATION_FRESH_MS = 30 * 24 * 60 * 60 * 1000;
/** "Not listed" is retried weekly: Bloknote publishes new routes when it deploys. */
export const LOCATION_MISSING_RETRY_MS = 7 * 24 * 60 * 60 * 1000;
/** Known locations rechecked per sync, so a month-old logbook doesn't refresh all at once. */
export const LOCATION_STALE_BATCH = 200;

const INDEX_BUCKETS = 1024;
const SUBTREE_DEPTH = 4;
const CONCURRENCY = 4;
const TIMEOUT_MS = 20_000;

export type RouteLocation = {
	country: string | null;
	/** Named climbing areas from the outermost (crag) to the nearest (sector). */
	areas: string[];
};

export type LocationCacheEntry = { location: RouteLocation | null; fetchedAt: string };

export type LocationCacheStore = {
	readLocations(refs: OsmElementRef[]): Map<string, LocationCacheEntry>;
	writeLocations(
		entries: { ref: OsmElementRef; location: RouteLocation | null }[],
		fetchedAt: string
	): void;
};

export function memoryLocationCache(): LocationCacheStore {
	const map = new Map<string, LocationCacheEntry>();
	return {
		readLocations: (refs) => {
			const out = new Map<string, LocationCacheEntry>();
			for (const r of refs) {
				const hit = map.get(osmKey(r));
				if (hit) out.set(osmKey(r), hit);
			}
			return out;
		},
		writeLocations: (entries, fetchedAt) => {
			for (const e of entries) map.set(osmKey(e.ref), { location: e.location, fetchedAt });
		}
	};
}

/** Slugs whose English name isn't just the capitalised words. */
const COUNTRY_NAMES: Record<string, string> = {
	'cote-divoire': "Côte d'Ivoire",
	reunion: 'Réunion',
	'palestine-israel': 'Palestine-Israel'
};

/** Pure: the country segment of a slug. The Americas have a subregion before the country. */
export function countryFromSlug(slug: string): string | null {
	const segments = slug.split('/');
	const index = segments[0] === 'americas' ? 2 : 1;
	// The last segment is the route itself, never a country.
	if (index >= segments.length - 1) return null;
	return countryLabel(segments[index]);
}

function countryLabel(slug: string): string {
	return (
		COUNTRY_NAMES[slug] ??
		slug
			.split('-')
			.map((w) => (w === 'and' ? w : w.charAt(0).toUpperCase() + w.slice(1)))
			.join(' ')
	);
}

const slugify = (text: string) =>
	text
		.normalize('NFD')
		.replace(/[\u0300-\u036f'’.]/g, '')
		.replace(/&/g, ' and ')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');

/** Other common spellings → the slug Bloknote uses for the same country. */
const COUNTRY_ALIASES: Record<string, string> = {
	usa: 'united-states',
	us: 'united-states',
	'united-states-of-america': 'united-states',
	uk: 'united-kingdom',
	'great-britain': 'united-kingdom',
	'czech-republic': 'czechia',
	turkiye: 'turkey'
};

let countrySlugs: Set<string> | null = null;

function knownCountrySlugs(): Set<string> {
	if (countrySlugs) return countrySlugs;
	const names = new Intl.DisplayNames(['en'], { type: 'region', fallback: 'none' });
	const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
	countrySlugs = new Set(['turkey']);
	// AA, EU, EZ, QO, UN, X*, and ZZ are groupings or placeholders, not countries.
	for (const a of letters)
		for (const b of letters) {
			const code = a + b;
			if (/^(AA|EU|EZ|QO|UN|X[^K]|ZZ)$/.test(code)) continue;
			const name = names.of(code);
			if (name) countrySlugs.add(slugify(name));
		}
	return countrySlugs;
}

/**
 * Pure: the country named by free text, spelled the way `countryFromSlug` spells it, or null.
 * Imported ticks sometimes carry only a crag name, which must not be filed as a country.
 */
export function countryFromName(text: string | null | undefined): string | null {
	const raw = slugify(text ?? '');
	const slug = COUNTRY_ALIASES[raw] ?? raw;
	return knownCountrySlugs().has(slug) ? countryLabel(slug) : null;
}

const ROUTE_KINDS = new Set(['route', 'route_bottom', 'route_top']);

/** Pure: a node's name when it is a named climbing area, not a region or a route. */
export function areaName(node: unknown): string | null {
	if (!node || typeof node !== 'object') return null;
	const { type, tags } = node as { type?: unknown; tags?: unknown };
	if (type === 'geographic' || !tags || typeof tags !== 'object') return null;
	const { name, climbing } = tags as { name?: unknown; climbing?: unknown };
	if (typeof climbing === 'string' && ROUTE_KINDS.has(climbing)) return null;
	return typeof name === 'string' && name.trim() ? name.trim().slice(0, 300) : null;
}

/** Raised internally to stop lookups; never leaves `resolveLocations`. */
class LookupStopped extends Error {}

/** One sync's file reader: each file is requested once, and the first failure stops the rest. */
function fileReader(fetchImpl: FetchLike) {
	const files = new Map<string, Promise<Record<string, unknown> | null>>();
	let stopped = false;
	async function load(path: string): Promise<Record<string, unknown> | null> {
		if (stopped) throw new LookupStopped();
		try {
			const res = await fetchImpl(`${BLOKNOTE_API}/${path}`, {
				headers: {
					accept: 'application/json',
					'user-agent': 'crag-stats (self-hosted climbing analytics)'
				},
				signal: AbortSignal.timeout(TIMEOUT_MS)
			});
			// A missing file is an answer (nothing in that bucket or area), not an outage.
			if (res.status === 404) return null;
			if (!res.ok) throw new LookupStopped();
			const body: unknown = JSON.parse(await res.text());
			if (!body || typeof body !== 'object' || Array.isArray(body)) throw new LookupStopped();
			return body as Record<string, unknown>;
		} catch {
			stopped = true;
			throw new LookupStopped();
		}
	}
	return (path: string) => {
		const hit = files.get(path) ?? load(path);
		files.set(path, hit);
		return hit;
	};
}

function own(file: Record<string, unknown> | null, key: string): unknown {
	return file && Object.hasOwn(file, key) ? file[key] : undefined;
}

/**
 * One route's place, or null when Bloknote doesn't list it. `complete` is false when the index
 * names an ancestor the place files don't have: the two are out of step (mid-deploy or renamed),
 * so the missing areas are unknown rather than absent.
 */
async function locate(
	ref: OsmElementRef,
	read: ReturnType<typeof fileReader>
): Promise<{ location: RouteLocation; complete: boolean } | null> {
	const index = await read(`osm-index/${ref.type}-${ref.id % INDEX_BUCKETS}.json`);
	const slug = own(index, String(ref.id));
	if (typeof slug !== 'string') return null;
	const segments = slug.split('/');
	if (segments.some((s) => !s || s === '.' || s === '..')) return null;

	const url = (parts: string[]) => `world/${parts.map(encodeURIComponent).join('/')}`;
	const areas: string[] = [];
	let complete = true;
	// Skip the continent, and stop before the last segment, which is the route itself.
	for (let depth = 2; depth < segments.length; depth++) {
		const node =
			depth <= SUBTREE_DEPTH
				? await read(`${url(segments.slice(0, depth))}/data.json`)
				: own(
						await read(`${url(segments.slice(0, SUBTREE_DEPTH))}/subtree.json`),
						segments.slice(SUBTREE_DEPTH, depth).join('/')
					);
		if (node == null) complete = false;
		const name = areaName(node);
		if (name && name !== areas.at(-1)) areas.push(name);
	}
	return { location: { country: countryFromSlug(slug), areas }, complete };
}

function isFresh(entry: LocationCacheEntry, now: number): boolean {
	const at = Date.parse(entry.fetchedAt);
	if (!Number.isFinite(at) || at > now) return false;
	return now - at < (entry.location ? LOCATION_FRESH_MS : LOCATION_MISSING_RETRY_MS);
}

/** Known locations for the refs. Never throws; unknown ones are simply absent. */
export async function resolveLocations(
	refs: OsmElementRef[],
	deps: { fetch: FetchLike; cache: LocationCacheStore; now?: () => number }
): Promise<Map<string, RouteLocation>> {
	const now = deps.now?.() ?? Date.now();
	const unique = [...new Map(refs.map((r) => [osmKey(r), r])).values()];
	const cached = deps.cache.readLocations(unique);
	const age = (r: OsmElementRef) => Date.parse(cached.get(osmKey(r))!.fetchedAt) || 0;
	const unseen = unique.filter((r) => !cached.has(osmKey(r)));
	const stale = unique
		.filter((r) => cached.has(osmKey(r)) && !isFresh(cached.get(osmKey(r))!, now))
		.sort((a, b) => age(a) - age(b))
		.slice(0, LOCATION_STALE_BATCH);

	const queue = [...unseen, ...stale];
	const answers: { ref: OsmElementRef; location: RouteLocation | null }[] = [];
	const partial = new Map<string, RouteLocation>();
	const read = fileReader(deps.fetch);
	let next = 0;
	const worker = async () => {
		while (next < queue.length) {
			const ref = queue[next++];
			try {
				// A route that dropped out of Bloknote's index keeps its last known location.
				const found = await locate(ref, read);
				const known = cached.get(osmKey(ref))?.location ?? null;
				if (found && !found.complete) {
					// Use what there is for now, but never cache it or replace a known place with it.
					if (!known) partial.set(osmKey(ref), found.location);
					continue;
				}
				answers.push({ ref, location: found?.location ?? known });
			} catch {
				return; // Unanswered refs aren't cached, so the next sync retries them.
			}
		}
	};
	await Promise.all(Array.from({ length: CONCURRENCY }, worker));
	if (answers.length > 0) deps.cache.writeLocations(answers, new Date(now).toISOString());

	const result = new Map<string, RouteLocation>(partial);
	for (const [key, entry] of cached) if (entry.location) result.set(key, entry.location);
	for (const a of answers) if (a.location) result.set(osmKey(a.ref), a.location);
	return result;
}
