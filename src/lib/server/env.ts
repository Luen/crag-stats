import {
	THECRAG_API_KEY,
	THECRAG_USERNAME,
	APP_PASSWORD,
	AUTH_SCOPE,
	SESSION_SECRET,
	DATABASE_PATH,
	SYNC_CRON,
	IMPORT_CRON,
	ROUTE_DATA_IMPORT,
	ROUTE_DATA_REFRESH_DAYS,
	WEATHER_IMPORT,
	CSV_INGEST_TOKEN,
	UPDATE_CHECK,
	DISPLAY_LOCALE,
	TZ,
	NODE_ENV
} from '$app/env/private';

const cache: Record<string, string | undefined> = {
	THECRAG_API_KEY,
	THECRAG_USERNAME,
	APP_PASSWORD,
	AUTH_SCOPE,
	SESSION_SECRET,
	DATABASE_PATH,
	SYNC_CRON,
	IMPORT_CRON,
	ROUTE_DATA_IMPORT,
	ROUTE_DATA_REFRESH_DAYS,
	WEATHER_IMPORT,
	CSV_INGEST_TOKEN,
	UPDATE_CHECK,
	DISPLAY_LOCALE,
	TZ,
	NODE_ENV
};

/** Read declared Kit env vars, with process.env fallback for Docker/runtime. */
export function env(name: string, fallback = ''): string {
	const fromKit = cache[name];
	if (fromKit != null && String(fromKit).length > 0) return String(fromKit);
	const fromProcess = process.env[name];
	if (fromProcess != null && fromProcess.length > 0) return fromProcess;
	return fallback;
}

export function hasTheCragApiKey() {
	return Boolean(env('THECRAG_API_KEY').trim());
}

export type LogbookMode = 'api' | 'csv' | 'bloknote';

/**
 * Whether this install accepts CSV uploads from a companion sender. The token is the only
 * thing that means "CSVs arrive here", so it also selects the logbook source: the next API
 * sync prunes every ascent it did not see, so an upload token and an API logbook cannot
 * both own the same rows.
 */
export function csvUploadConfigured() {
	return Boolean(env('CSV_INGEST_TOKEN').trim());
}

/** Bloknote (AT Protocol) handle or DID whose public ticks are the logbook (#529). */
export function bloknoteHandle(): string | null {
	return env('BLOKNOTE_HANDLE').trim() || null;
}

/**
 * Logbook source. `csv` keeps THECRAG_API_KEY available for route data and area lookups
 * while the logbook arrives by CSV upload, so the API sync never runs and never prunes
 * uploaded ascents.
 *
 * `bloknote` replaces the theCrag logbook entirely: Bloknote users import theCrag and other
 * logbooks into their AT Protocol account once and keep logging there, and imported ticks
 * carry no link back to the theCrag ascent, so running both syncs would count every climb
 * twice. It wins over an upload token because it is the more specific choice.
 */
export function logbookMode(): LogbookMode {
	if (bloknoteHandle()) return 'bloknote';
	return csvUploadConfigured() ? 'csv' : 'api';
}

/** theCrag username (no `@`) for FA/FFA matching when the logbook arrives by CSV. */
export function theCragUsername(): string | null {
	return env('THECRAG_USERNAME').trim() || null;
}

/** Safe for Settings: never expose the configured key. True only for the theCrag API sync. */
export function getTheCragSyncConfiguration(): { configured: boolean; mode: LogbookMode } {
	const mode = logbookMode();
	return { configured: mode === 'api' && hasTheCragApiKey(), mode };
}

/** Whether a scheduled/manual logbook sync exists in this mode (theCrag API or Bloknote). */
export function getLogbookSyncConfiguration(): { configured: boolean; mode: LogbookMode } {
	const mode = logbookMode();
	if (mode === 'bloknote') return { configured: true, mode };
	return getTheCragSyncConfiguration();
}

/** Safe for Settings: whether opt-in route work has a usable key in this mode. */
export function getRouteDataConfiguration(): {
	mode: LogbookMode;
	hasApiKey: boolean;
	hasUsername: boolean;
} {
	return {
		mode: logbookMode(),
		hasApiKey: hasTheCragApiKey(),
		hasUsername: Boolean(theCragUsername())
	};
}

/** Boolean env flag: true / 1 / yes / on (any case). Anything else, or unset, is false. */
export function envFlag(name: string): boolean {
	return ['1', 'true', 'yes', 'on'].includes(env(name).trim().toLowerCase());
}
