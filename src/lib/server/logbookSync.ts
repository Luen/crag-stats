/**
 * The install's logbook sync, whichever source owns the logbook: the theCrag API by default,
 * or Bloknote when `BLOKNOTE_HANDLE` is set (#529). CSV mode has no pull. Scheduler, Settings,
 * `/api/sync`, and the dashboard go through here so only one source ever prunes the logbook.
 */
import { runBloknoteSync } from './bloknoteSync';
import { logbookMode } from './env';
import { getOrCreateSyncState } from './ingest';
import { runTheCragSync } from './sync';

export async function runLogbookSync(opts?: { full?: boolean }) {
	return logbookMode() === 'bloknote' ? runBloknoteSync() : runTheCragSync(opts);
}

export function getLogbookSyncStatus() {
	return getOrCreateSyncState(logbookMode() === 'bloknote' ? 'bloknote' : 'thecrag');
}
