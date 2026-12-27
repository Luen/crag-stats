/** SQLite-backed OSM element cache for the Bloknote logbook (#529). Cleared by Wipe. */
import { and, eq, inArray } from 'drizzle-orm';
import { db, ensureSchema } from './db';
import { osmElementCache } from './db/schema';
import type {
	LocationCacheEntry,
	LocationCacheStore,
	RouteLocation
} from './providers/bloknote/location';
import { osmKey, type OsmElementRef, type OsmRouteInfo } from './providers/bloknote/osm';
import type { OsmCacheEntry, OsmCacheStore } from './providers/bloknote/osmCache';

function parseObject<T>(raw: string | null): T | null {
	if (!raw) return null;
	try {
		const v = JSON.parse(raw) as T;
		return v && typeof v === 'object' ? v : null;
	} catch {
		return null;
	}
}

function parseLocation(raw: string | null): RouteLocation | null {
	const v = parseObject<RouteLocation>(raw);
	return v && Array.isArray(v.areas) ? v : null;
}

function readRows(refs: OsmElementRef[]): (typeof osmElementCache.$inferSelect)[] {
	ensureSchema();
	const byType = new Map<string, number[]>();
	for (const r of refs) byType.set(r.type, [...(byType.get(r.type) ?? []), r.id]);
	const out: (typeof osmElementCache.$inferSelect)[] = [];
	for (const [type, ids] of byType) {
		// SQLite caps bound parameters, so read large logbooks in slices.
		for (let i = 0; i < ids.length; i += 500) {
			out.push(
				...db
					.select()
					.from(osmElementCache)
					.where(
						and(
							eq(osmElementCache.elementType, type),
							inArray(osmElementCache.elementId, ids.slice(i, i + 500))
						)
					)
					.all()
			);
		}
	}
	return out;
}

const rowKey = (row: { elementType: string; elementId: number }) =>
	osmKey({ type: row.elementType as OsmElementRef['type'], id: row.elementId });

export const dbOsmCache: OsmCacheStore = {
	read(refs) {
		const out = new Map<string, OsmCacheEntry>();
		for (const row of readRows(refs)) {
			out.set(rowKey(row), {
				info: parseObject<OsmRouteInfo>(row.infoJson),
				fetchedAt: row.fetchedAt
			});
		}
		return out;
	},
	write(entries, fetchedAt) {
		ensureSchema();
		db.transaction((tx) => {
			for (const { ref, info } of entries) {
				const values = { infoJson: info ? JSON.stringify(info) : null, fetchedAt };
				tx.insert(osmElementCache)
					.values({ elementType: ref.type, elementId: ref.id, ...values })
					.onConflictDoUpdate({
						target: [osmElementCache.elementType, osmElementCache.elementId],
						set: values
					})
					.run();
			}
		});
	}
};

/** Locations live on the same rows but refresh separately, so neither write touches the other. */
export const dbLocationCache: LocationCacheStore = {
	readLocations(refs) {
		const out = new Map<string, LocationCacheEntry>();
		for (const row of readRows(refs)) {
			if (!row.locationFetchedAt) continue;
			out.set(rowKey(row), {
				location: parseLocation(row.locationJson),
				fetchedAt: row.locationFetchedAt
			});
		}
		return out;
	},
	writeLocations(entries, fetchedAt) {
		ensureSchema();
		db.transaction((tx) => {
			for (const { ref, location } of entries) {
				// The Overpass lookup has already created the row.
				tx.update(osmElementCache)
					.set({
						locationJson: location ? JSON.stringify(location) : null,
						locationFetchedAt: fetchedAt
					})
					.where(
						and(eq(osmElementCache.elementType, ref.type), eq(osmElementCache.elementId, ref.id))
					)
					.run();
			}
		});
	}
};
