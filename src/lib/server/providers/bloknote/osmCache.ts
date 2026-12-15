/**
 * Cached OSM route lookups for Bloknote ticks (#529). OSM climbing tags change rarely, and
 * the Bloknote author suggests assuming an element is unchanged for at least a week, so a
 * daily sync normally sends no Overpass request at all. Elements Bloknote has never seen
 * are always fetched; stale ones refresh oldest first, at most one request's worth per sync,
 * so a sync never waits out the 60 s gap just to refresh.
 */
import { lookupOsmRoutes, osmKey, OVERPASS_BATCH } from './osm';
import type { FetchLike } from './atproto';
import type { OsmElementRef, OsmRouteInfo } from './osm';

/** An answer with route info stays fresh for a week. */
export const OSM_FRESH_MS = 7 * 24 * 60 * 60 * 1000;
/** "Not returned" is retried after a day: Overpass mirrors can lag a new element. */
export const OSM_MISSING_RETRY_MS = 24 * 60 * 60 * 1000;

export type OsmCacheEntry = { info: OsmRouteInfo | null; fetchedAt: string };

export type OsmCacheStore = {
	read(refs: OsmElementRef[]): Map<string, OsmCacheEntry>;
	write(entries: { ref: OsmElementRef; info: OsmRouteInfo | null }[], fetchedAt: string): void;
};

/** In-process store for tests and callers without a database. */
export function memoryOsmCache(initial?: Map<string, OsmCacheEntry>): OsmCacheStore {
	const map = new Map(initial);
	return {
		read: (refs) => {
			const out = new Map<string, OsmCacheEntry>();
			for (const r of refs) {
				const hit = map.get(osmKey(r));
				if (hit) out.set(osmKey(r), hit);
			}
			return out;
		},
		write: (entries, fetchedAt) => {
			for (const e of entries) map.set(osmKey(e.ref), { info: e.info, fetchedAt });
		}
	};
}

export function isFresh(entry: OsmCacheEntry, now: number): boolean {
	const at = Date.parse(entry.fetchedAt);
	if (!Number.isFinite(at) || at > now) return false;
	return now - at < (entry.info ? OSM_FRESH_MS : OSM_MISSING_RETRY_MS);
}

/** Pure: which refs to request now. Unseen refs always; stale refs oldest first, capped. */
export function planOsmFetch(
	refs: OsmElementRef[],
	cached: Map<string, OsmCacheEntry>,
	now: number
): { unseen: OsmElementRef[]; stale: OsmElementRef[] } {
	const unique = [...new Map(refs.map((r) => [osmKey(r), r])).values()];
	const unseen = unique.filter((r) => !cached.has(osmKey(r)));
	const stale = unique
		.filter((r) => {
			const hit = cached.get(osmKey(r));
			return hit != null && !isFresh(hit, now);
		})
		.sort(
			(a, b) =>
				Date.parse(cached.get(osmKey(a))!.fetchedAt) - Date.parse(cached.get(osmKey(b))!.fetchedAt)
		)
		.slice(0, Math.max(0, OVERPASS_BATCH - unseen.length));
	return { unseen, stale };
}

/**
 * Route info for every ref, from the cache where fresh and Overpass otherwise. A failed
 * refresh of stale entries falls back to the cached answer; a failed lookup of an unseen
 * element throws (fixed message), so the sync stops before reconcile.
 */
export async function resolveOsmRoutes(
	refs: OsmElementRef[],
	deps: {
		fetch: FetchLike;
		cache: OsmCacheStore;
		sleep?: (ms: number) => Promise<void>;
		now?: () => number;
	}
): Promise<Map<string, OsmRouteInfo>> {
	const result = new Map<string, OsmRouteInfo>();
	if (refs.length === 0) return result;
	const now = deps.now?.() ?? Date.now();
	const cached = deps.cache.read(refs);
	const { unseen, stale } = planOsmFetch(refs, cached, now);
	const toFetch = [...unseen, ...stale];

	let fetched: Map<string, OsmRouteInfo> | null = null;
	if (toFetch.length > 0) {
		try {
			fetched = await lookupOsmRoutes(toFetch, deps);
		} catch (err) {
			if (unseen.length > 0) throw err;
		}
	}
	if (fetched) {
		// A refresh that leaves out an element we already know keeps the known answer: a
		// lagging mirror must not erase a route. Unseen elements record "not returned".
		const answers = toFetch.map((ref) => ({
			ref,
			info: fetched!.get(osmKey(ref)) ?? cached.get(osmKey(ref))?.info ?? null
		}));
		deps.cache.write(answers, new Date(now).toISOString());
		for (const a of answers) cached.set(osmKey(a.ref), { info: a.info, fetchedAt: '' });
	}
	for (const [key, entry] of cached) if (entry.info) result.set(key, entry.info);
	return result;
}
