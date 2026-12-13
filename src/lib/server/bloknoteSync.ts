/**
 * Read-only Bloknote sync (#529, draft). Bloknote stays the source of truth for its ticks:
 * every run pulls all public `org.bloknote.logbook.tick` records, upserts them, then prunes
 * local `bloknote` ascents that no longer exist upstream. Not wired into the scheduler or
 * Settings yet; see docs/dev/BLOKNOTE.md.
 */
import { env } from './env';
import {
	getOrCreateSyncState,
	reconcileProviderAscents,
	updateSyncState,
	upsertAscents
} from './ingest';
import { AtprotoError, BLOKNOTE_PROVIDER, pullBloknoteLogbook } from './providers/bloknote';
import type { FetchLike, TxtResolver } from './providers/bloknote/atproto';
import { refreshProjects } from './projects';
import { syncIsCurrent } from './syncGeneration';

let syncing = false;

export function getBloknoteHandle(): string | null {
	return env('BLOKNOTE_HANDLE').trim() || null;
}

export async function runBloknoteSync(deps?: {
	fetch?: FetchLike;
	resolveTxt?: TxtResolver;
	sleep?: (ms: number) => Promise<void>;
	handle?: string;
}) {
	const handle = deps?.handle ?? getBloknoteHandle();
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
			sleep: deps?.sleep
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
