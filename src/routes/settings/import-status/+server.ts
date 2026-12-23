import { json } from '@sveltejs/kit';
import { getRouteHistoryStatus } from '#lib/server/routeHistoryImport';
import { getWeatherImportStatus } from '#lib/server/weatherImport';
import type { RequestHandler } from './$types';

/**
 * GET /settings/import-status — route-data and weather import counts for live progress on
 * Settings. Read-only, local counts only; never contacts theCrag or Open-Meteo.
 */
export const GET: RequestHandler = ({ locals }) => {
	if (!locals.authed) {
		return json({ error: 'Forbidden' }, { status: 403, headers: { 'Cache-Control': 'no-store' } });
	}
	return json(
		{
			serverNow: Date.now(),
			routeHistory: getRouteHistoryStatus(),
			weatherImport: getWeatherImportStatus()
		},
		{ headers: { 'Cache-Control': 'no-store' } }
	);
};
