import type { CanonicalAscent } from '../types';
import {
	listAllRecords,
	resolveIdentity,
	TICK_COLLECTION,
	type AtprotoIdentity,
	type FetchLike,
	type TxtResolver
} from './atproto';
import { mapBloknoteTick, readTick } from './map';
import { memoryLocationCache, resolveLocations, type LocationCacheStore } from './location';
import { osmKey, type OsmElementRef } from './osm';
import { memoryOsmCache, resolveOsmRoutes, type OsmCacheStore } from './osmCache';

export type BloknotePull = {
	identity: AtprotoIdentity;
	ascents: CanonicalAscent[];
	/** Tick records listed upstream, including skipped ones (zero-result prune guard). */
	recordCount: number;
	skipped: { invalid: number; osmMissing: number; noRoute: number };
	/**
	 * Records whose OSM element Overpass did not return (deleted, redacted, or a short
	 * answer). Still upstream, so reconcile must not prune their existing local rows.
	 */
	retainedIds: string[];
};

/**
 * Full read-only pull: resolve the handle, list every tick record, look up referenced OSM
 * elements, and map them. Any failure throws before the caller reconciles.
 */
export async function pullBloknoteLogbook(
	actor: string,
	deps: {
		fetch: FetchLike;
		resolveTxt?: TxtResolver;
		sleep?: (ms: number) => Promise<void>;
		/** OSM lookup cache; defaults to a per-call memory cache (every element fetched). */
		osmCache?: OsmCacheStore;
		/** Country and crag cache; defaults to a per-call memory cache. */
		locationCache?: LocationCacheStore;
		now?: () => number;
	}
): Promise<BloknotePull> {
	const identity = await resolveIdentity(actor, deps);
	const records = await listAllRecords(identity, TICK_COLLECTION, deps);

	const refs: OsmElementRef[] = [];
	for (const r of records) {
		const subject = readTick(r.value)?.subject;
		if (subject) refs.push(subject);
	}
	const osm = await resolveOsmRoutes(refs, {
		fetch: deps.fetch,
		sleep: deps.sleep,
		now: deps.now,
		cache: deps.osmCache ?? memoryOsmCache()
	});

	const locations = await resolveLocations(
		refs.filter((r) => osm.has(osmKey(r))),
		{ fetch: deps.fetch, now: deps.now, cache: deps.locationCache ?? memoryLocationCache() }
	);

	const ascents: CanonicalAscent[] = [];
	const skipped = { invalid: 0, osmMissing: 0, noRoute: 0 };
	const retainedIds: string[] = [];
	for (const r of records) {
		const mapped = mapBloknoteTick(r, osm, locations);
		if (mapped.ok) ascents.push(mapped.ascent);
		else if (mapped.reason === 'osm-missing') {
			skipped.osmMissing++;
			retainedIds.push(r.uri);
		} else if (mapped.reason === 'no-route') skipped.noRoute++;
		else skipped.invalid++;
	}
	return { identity, ascents, recordCount: records.length, skipped, retainedIds };
}

export { BLOKNOTE_PROVIDER, mapBloknoteTick } from './map';
export { AtprotoError } from './atproto';
