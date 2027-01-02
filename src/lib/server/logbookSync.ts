/**
 * The install's logbook sync, whichever source owns the logbook: the theCrag API by default,
 * or Bloknote when `BLOKNOTE_HANDLE` is set (#529). CSV mode has no pull. Scheduler, Settings,
 * `/api/sync`, and the dashboard go through here so only one source ever prunes the logbook.
 */
import { ne, sql } from 'drizzle-orm';
import { runBloknoteSync } from './bloknoteSync';
import { db, ensureSchema } from './db';
import { ascents } from './db/schema';
import { logbookMode } from './env';
import { getOrCreateSyncState } from './ingest';
import { runTheCragSync } from './sync';

export async function runLogbookSync(opts?: { full?: boolean }) {
	return logbookMode() === 'bloknote' ? runBloknoteSync() : runTheCragSync(opts);
}

export function getLogbookSyncStatus() {
	return getOrCreateSyncState(logbookProvider());
}

/** Provider id of the rows the active logbook source owns (CSV uploads are theCrag rows). */
function logbookProvider() {
	return logbookMode() === 'bloknote' ? 'bloknote' : 'thecrag';
}

/**
 * Ascents left behind by another logbook source. Analytics count every stored ascent, so after a
 * switch these double any climb that is in both logbooks; Settings warns about them.
 */
export function countOtherSourceAscents(): number {
	ensureSchema();
	return db
		.select({ n: sql<number>`count(*)` })
		.from(ascents)
		.where(ne(ascents.provider, logbookProvider()))
		.get()!.n;
}
