/**
 * Read-only Bloknote sync (#529). Bloknote stays the source of truth for its ticks: every
 * run pulls all public `org.bloknote.logbook.tick` records, upserts them, then prunes local
 * `bloknote` ascents that no longer exist upstream. `BLOKNOTE_HANDLE` makes this the logbook
 * sync (see `logbookSync.ts`); docs/dev/BLOKNOTE.md has the details.
 */
import { bloknoteHandle } from './env';
import {
	getOrCreateSyncState,
	reconcileProviderAscents,
	updateSyncState,
	upsertAscents
} from './ingest';
import { AtprotoError, BLOKNOTE_PROVIDER, pullBloknoteLogbook } from './providers/bloknote';
import type { FetchLike, TxtResolver } from './providers/bloknote/atproto';
import { dbLocationCache, dbOsmCache } from './osmElementCache';
import { refreshProjects } from './projects';
import { syncIsCurrent } from './syncGeneration';
import { triggerWeatherImport } from './weatherImport';

let syncing = false;

export async function runBloknoteSync(deps?: {
	fetch?: FetchLike;
	resolveTxt?: TxtResolver;
	sleep?: (ms: number) => Promise<void>;
	now?: () => number;
	handle?: string;
}) {
	const handle = deps?.handle ?? bloknoteHandle();
	if (!handle) throw new Error('BLOKNOTE_HANDLE is not set');
	if (syncing) return { skipped: true as const, reason: 'Sync already in progress' };

	syncing = true;
	const stillCurrent = syncIsCurrent();
	getOrCreateSyncState(BLOKNOTE_PROVIDER);
	updateSyncState(BLOKNOTE_PROVIDER, {
		status: 'running',
		lastSyncAt: new Date().toISOString(),
		lastError: null
	});

	try {
		const pull = await pullBloknoteLogbook(handle, {
			fetch: deps?.fetch ?? fetch,
			resolveTxt: deps?.resolveTxt,
			sleep: deps?.sleep,
			now: deps?.now,
			// A wipe during a long lookup must not be followed by late cache writes.
			osmCache: {
				...dbOsmCache,
				write: (...args) => void (stillCurrent() && dbOsmCache.write(...args))
			},
			locationCache: {
				...dbLocationCache,
				writeLocations: (...args) =>
					void (stillCurrent() && dbLocationCache.writeLocations(...args))
			}
		});
		if (!stillCurrent()) throw new Error('Sync cancelled because local data was cleared.');

		const created = upsertAscents(pull.ascents);
		// No upstream ascent total exists, so guard the zero case ourselves: an empty
		// listing only prunes when the account really has no tick records.
		// Ticks whose OSM element was not returned are still upstream: keep any local row.
		const pruned = reconcileProviderAscents(
			BLOKNOTE_PROVIDER,
			[...pull.ascents.map((a) => a.externalId), ...pull.retainedIds],
			{ expectedCount: pull.recordCount }
		);
		refreshProjects();

		updateSyncState(BLOKNOTE_PROVIDER, {
			status: 'idle',
			lastSuccessAt: new Date().toISOString(),
			lastError: null
		});
		// Opt-in (WEATHER_IMPORT): OSM routes carry coordinates, so outdoor days can be cached.
		triggerWeatherImport('after sync');
		return {
			skipped: false as const,
			count: pull.ascents.length,
			created,
			pruned,
			skippedTicks: pull.skipped
		};
	} catch (err) {
		const message = err instanceof AtprotoError ? err.message : 'Bloknote sync failed unexpectedly';
		updateSyncState(
			BLOKNOTE_PROVIDER,
			stillCurrent() ? { status: 'error', lastError: message } : { status: 'idle', lastError: null }
		);
		throw err instanceof AtprotoError ? err : new Error(message);
	} finally {
		syncing = false;
	}
}
