/** SQLite-backed OSM element cache for the Bloknote logbook (#529). Cleared by Wipe. */
import { and, eq, inArray } from 'drizzle-orm';
import { db, ensureSchema } from './db';
import { osmElementCache } from './db/schema';
import { osmKey, type OsmElementRef, type OsmRouteInfo } from './providers/bloknote/osm';
import type { OsmCacheEntry, OsmCacheStore } from './providers/bloknote/osmCache';

function parseInfo(raw: string | null): OsmRouteInfo | null {
	if (!raw) return null;
	try {
		const v = JSON.parse(raw) as OsmRouteInfo;
		return v && typeof v === 'object' ? v : null;
	} catch {
		return null;
	}
}

export const dbOsmCache: OsmCacheStore = {
	read(refs) {
		ensureSchema();
		const out = new Map<string, OsmCacheEntry>();
		const byType = new Map<string, number[]>();
		for (const r of refs) byType.set(r.type, [...(byType.get(r.type) ?? []), r.id]);
		for (const [type, ids] of byType) {
			// SQLite caps bound parameters, so read large logbooks in slices.
			for (let i = 0; i < ids.length; i += 500) {
				const rows = db
					.select()
					.from(osmElementCache)
					.where(
						and(
							eq(osmElementCache.elementType, type),
							inArray(osmElementCache.elementId, ids.slice(i, i + 500))
						)
					)
					.all();
				for (const row of rows) {
					const key = osmKey({ type: row.elementType as OsmElementRef['type'], id: row.elementId });
					out.set(key, { info: parseInfo(row.infoJson), fetchedAt: row.fetchedAt });
				}
			}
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
