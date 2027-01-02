import { exportLogbookCsv } from '#lib/server/exportCsv';
import type { RequestHandler } from './$types';
import { localToday } from '#lib/server/today';

/** GET /settings/export — download local logbook as CSV. */
export const GET: RequestHandler = ({ locals }) => {
	if (!locals.authed) {
		return new Response('Forbidden', {
			status: 403,
			headers: { 'Cache-Control': 'no-store' }
		});
	}
	const csv = exportLogbookCsv();
	const stamp = localToday();
	return new Response(csv, {
		headers: {
			'Content-Type': 'text/csv; charset=utf-8',
			'Content-Disposition': `attachment; filename="crag-stats-logbook-${stamp}.csv"`,
			'Cache-Control': 'private, no-store'
		}
	});
};
