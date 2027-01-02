/**
 * OpenStreetMap route lookup for Bloknote ticks (#529).
 *
 * A tick that references an OSM element stores only `{type, id, version}`. Name, grade,
 * discipline and coordinates live in the element's OSM tags, so we read them back in one
 * batched Overpass request per chunk (`out tags center`), paced like our other importers.
 * Answers are cached by `osmCache.ts`; country and crag come from `location.ts`.
 */
import type { FetchLike } from './atproto';
import { AtprotoError } from './atproto';

export type OsmElementType = 'node' | 'way' | 'relation';

export type OsmElementRef = { type: OsmElementType; id: number; version?: number | null };

export type OsmRouteInfo = {
	name: string | null;
	/** Grade text plus the scale its OSM tag names (`climbing:grade:<scale>`). */
	grade: { scale: string; text: string } | null;
	gearStyle: 'Sport' | 'Trad' | 'Boulder' | null;
	heightM: number | null;
	bolts: number | null;
	lat: number | null;
	lon: number | null;
	tags: Record<string, string>;
};

export const OVERPASS_URL = 'https://overpass-api.de/api/interpreter';
/** ~1,000 elements covers most logbooks in one request (Bloknote author's guidance, #529). */
export const OVERPASS_BATCH = 1000;
/** A full minute between requests, as the public Overpass instances ask of bulk users. */
const MIN_GAP_MS = 60_000;

/**
 * Scale preference when an element carries several grades. Scales our parser reads
 * reliably come first; UIAA and the rest are kept as raw text, never scored (bare
 * UIAA "7" must not become Ewbank 7).
 */
const ROUTE_GRADE_TAGS: readonly (readonly [tag: string, scale: string])[] = [
	['climbing:grade:french', 'french'],
	['climbing:grade:french_british', 'french'],
	['climbing:grade:yds_class', 'yds_class'],
	['climbing:grade:yds', 'yds_class'],
	['climbing:grade:ewbank', 'ewbank']
];
/** Bloknote writes Font grades as `fb`; the other spellings are also in use on OSM. */
const BOULDER_GRADE_TAGS: typeof ROUTE_GRADE_TAGS = [
	['climbing:grade:fb', 'font'],
	['climbing:grade:font', 'font'],
	['climbing:grade:fontainebleau', 'font'],
	['climbing:grade:hueco', 'hueco'],
	['climbing:grade:vscale', 'hueco']
];
const UNSCORED_GRADE_TAGS: typeof ROUTE_GRADE_TAGS = [
	['climbing:grade:uiaa', 'uiaa'],
	['climbing:grade:saxon', 'saxon'],
	['climbing:grade:british_adjectival', 'british_adjectival'],
	['climbing:grade:norwegian', 'norwegian'],
	['climbing:grade:polish', 'polish'],
	// No scale named, so the text is shown but never scored.
	['climbing:grade', 'unknown']
];

export function osmKey(ref: OsmElementRef): string {
	return `${ref.type}/${ref.id}`;
}

export function isOsmElementRef(value: unknown): value is OsmElementRef {
	if (!value || typeof value !== 'object') return false;
	const v = value as { type?: unknown; id?: unknown };
	return (
		(v.type === 'node' || v.type === 'way' || v.type === 'relation') &&
		typeof v.id === 'number' &&
		Number.isSafeInteger(v.id) &&
		v.id > 0
	);
}

function numberTag(raw: string | undefined): number | null {
	if (!raw) return null;
	const n = Number.parseFloat(raw.replace(',', '.'));
	return Number.isFinite(n) && n > 0 ? n : null;
}

/** Pure: `climbing:length` in metres. Metres unless it says feet; anything else is unknown. */
export function parseOsmLength(raw: string | undefined): number | null {
	const m = /^(\d+(?:\.\d+)?)\s*(m|met(?:er|re)s?|'|ft|feet|foot)?$/i.exec(
		(raw ?? '').trim().replace(',', '.')
	);
	if (!m || !(Number(m[1]) > 0)) return null;
	const metres = /^(?:'|f)/i.test(m[2] ?? '') ? Number(m[1]) * 0.3048 : Number(m[1]);
	return Math.round(metres * 100) / 100;
}

/** Pure: OSM tags (+ optional coordinates) → the fields a route row needs. */
export function parseOsmClimbingTags(
	tags: Record<string, string>,
	coords?: { lat?: number | null; lon?: number | null }
): OsmRouteInfo {
	const yes = (k: string) => (tags[k] ?? '').toLowerCase() === 'yes';
	const climbing = (tags.climbing ?? '').toLowerCase();
	let gearStyle: OsmRouteInfo['gearStyle'] = null;
	if (climbing === 'boulder' || yes('climbing:boulder')) gearStyle = 'Boulder';
	else if (yes('climbing:trad') && !yes('climbing:sport')) gearStyle = 'Trad';
	else if (yes('climbing:sport')) gearStyle = 'Sport';
	else if (yes('climbing:trad')) gearStyle = 'Trad';

	// A boulder may also carry a route grade; only its boulder grade can be scored.
	const gradeTags =
		gearStyle === 'Boulder'
			? [...BOULDER_GRADE_TAGS, ...ROUTE_GRADE_TAGS, ...UNSCORED_GRADE_TAGS]
			: [...ROUTE_GRADE_TAGS, ...BOULDER_GRADE_TAGS, ...UNSCORED_GRADE_TAGS];
	let grade: OsmRouteInfo['grade'] = null;
	for (const [tag, scale] of gradeTags) {
		const text = tags[tag]?.trim();
		if (text) {
			grade = { scale, text };
			break;
		}
	}
	if (!gearStyle && (grade?.scale === 'font' || grade?.scale === 'hueco')) gearStyle = 'Boulder';

	const lat = coords?.lat;
	const lon = coords?.lon;
	return {
		name: tags.name?.trim() || null,
		grade,
		gearStyle,
		heightM: parseOsmLength(tags['climbing:length']),
		bolts: numberTag(tags['climbing:bolts']),
		lat: typeof lat === 'number' && Number.isFinite(lat) ? lat : null,
		lon: typeof lon === 'number' && Number.isFinite(lon) ? lon : null,
		tags
	};
}

export function overpassQuery(refs: OsmElementRef[]): string {
	const byType: Record<OsmElementType, number[]> = { node: [], way: [], relation: [] };
	for (const r of refs) byType[r.type].push(r.id);
	const parts = (Object.keys(byType) as OsmElementType[])
		.filter((t) => byType[t].length > 0)
		.map((t) => `${t}(id:${byType[t].join(',')});`);
	return `[out:json][timeout:180];(${parts.join('')});out tags center;`;
}

type OverpassElement = {
	type?: unknown;
	id?: unknown;
	lat?: unknown;
	lon?: unknown;
	center?: { lat?: unknown; lon?: unknown };
	tags?: unknown;
};

/**
 * Overpass reports timeouts and memory limits as HTTP 200 with a `remark` and whatever it had
 * so far. That is a failed lookup, not proof that the absent elements don't exist.
 */
function isCompleteOverpassBody(body: unknown): boolean {
	const b = body as { elements?: unknown; remark?: unknown } | null;
	return Array.isArray(b?.elements) && !b.remark;
}

/** Pure: Overpass JSON → info keyed by `type/id`. Unknown elements are simply absent. */
export function parseOverpassResponse(body: unknown): Map<string, OsmRouteInfo> {
	const out = new Map<string, OsmRouteInfo>();
	const elements = (body as { elements?: unknown })?.elements;
	if (!Array.isArray(elements)) return out;
	for (const el of elements as OverpassElement[]) {
		const candidate: unknown = el;
		if (!isOsmElementRef(candidate)) continue;
		const ref: OsmElementRef = { type: candidate.type, id: candidate.id };
		const tags: Record<string, string> = {};
		if (el.tags && typeof el.tags === 'object') {
			for (const [k, v] of Object.entries(el.tags as Record<string, unknown>)) {
				if (typeof v === 'string') tags[k] = v;
			}
		}
		const point = typeof el.lat === 'number' ? el : (el.center ?? {});
		out.set(
			osmKey(ref),
			parseOsmClimbingTags(tags, {
				lat: typeof point.lat === 'number' ? point.lat : null,
				lon: typeof point.lon === 'number' ? point.lon : null
			})
		);
	}
	return out;
}

/**
 * Look up OSM elements in paced, batched Overpass requests. Throws a fixed message on any
 * failed chunk so the sync stops before reconcile instead of storing nameless routes.
 */
export async function lookupOsmRoutes(
	refs: OsmElementRef[],
	deps: { fetch: FetchLike; sleep?: (ms: number) => Promise<void>; url?: string }
): Promise<Map<string, OsmRouteInfo>> {
	const unique = [...new Map(refs.map((r) => [osmKey(r), r])).values()];
	const sleep = deps.sleep ?? ((ms: number) => new Promise((r) => setTimeout(r, ms)));
	const result = new Map<string, OsmRouteInfo>();
	for (let i = 0; i < unique.length; i += OVERPASS_BATCH) {
		if (i > 0) await sleep(MIN_GAP_MS);
		const chunk = unique.slice(i, i + OVERPASS_BATCH);
		let res: Response;
		try {
			res = await deps.fetch(deps.url ?? OVERPASS_URL, {
				method: 'POST',
				headers: {
					'content-type': 'application/x-www-form-urlencoded',
					accept: 'application/json',
					'user-agent': 'crag-stats (self-hosted climbing analytics)'
				},
				body: new URLSearchParams({ data: overpassQuery(chunk) }).toString()
			});
		} catch {
			throw new AtprotoError('Could not look up OpenStreetMap routes');
		}
		if (!res.ok) throw new AtprotoError('Could not look up OpenStreetMap routes');
		let body: unknown;
		try {
			body = JSON.parse(await res.text());
		} catch {
			throw new AtprotoError('Could not look up OpenStreetMap routes');
		}
		if (!isCompleteOverpassBody(body)) {
			throw new AtprotoError('Could not look up OpenStreetMap routes');
		}
		for (const [k, v] of parseOverpassResponse(body)) result.set(k, v);
	}
	return result;
}
