import { building } from '$app/env';
import type { Handle, ServerInit } from '@sveltejs/kit/hooks';
import {
	configuredSessionSecret,
	decodePathname,
	isAuthEnabled,
	isProtectedPath,
	sessionCookieName,
	verifySessionToken,
	verifySharedSecret
} from '#lib/server/auth';
import { getAppSetting, getSearchIndexing } from '#lib/server/appSettings';
import { ensureSchema } from '#lib/server/db';
import { runDataMigrations } from '#lib/server/db/dataMigrations';
import { DEFAULT_LOCALE, resolveLocale } from '#lib/i18n';
import { env } from '#lib/server/env';
import { startScheduler } from '#lib/server/scheduler';
import { isNoindexPath } from '#lib/server/seo';
import { offlineAllowed } from '#lib/server/offline';

ensureSchema();

// Run cached-data upgrades before scheduled work or requests. The scheduler
// then starts daily cron + an immediate first sync when a key is configured.
export const init: ServerInit = () => {
	if (building) return;
	try {
		const applied = runDataMigrations();
		if (applied.length) console.log(`[db] applied data migrations: ${applied.join(', ')}`);
	} catch (err) {
		// Data migrations only repair cached provider data, which a sync can rebuild. A failed one
		// has rolled back and retries on the next boot; don't take the instance down over it.
		console.error('[db] data migration failed:', err instanceof Error ? err.message : err);
	}
	startScheduler();
};

const PUBLIC = new Set(['/login', '/logout', '/health', '/robots.txt']);

const SECURITY_HEADERS: Record<string, string> = {
	'X-Content-Type-Options': 'nosniff',
	'X-Frame-Options': 'DENY',
	'Referrer-Policy': 'strict-origin-when-cross-origin',
	'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'
};

function finish(res: Response, path: string, routeId = ''): Response {
	res.headers.set('x-crag-offline', offlineAllowed() ? 'public' : 'disabled');
	for (const [k, v] of Object.entries(SECURITY_HEADERS)) res.headers.set(k, v);
	// Search-engine visibility (Settings toggle; always off behind AUTH_SCOPE=all and on admin paths).
	if (
		isNoindexPath(path) ||
		(routeId !== '' && isNoindexPath(routeId)) ||
		!getSearchIndexing().allowed
	) {
		res.headers.set('X-Robots-Tag', 'noindex, nofollow');
	}
	return res;
}

export const handle: Handle = async ({ event, resolve }) => {
	const path = decodePathname(event.url.pathname);
	if (path === null) {
		return new Response('Bad Request', { status: 400, headers: SECURITY_HEADERS });
	}
	const routeId = event.route.id ?? '';

	// Resolve the interface language once per request so the shell (`%lang%`), the root layout
	// and every server-rendered string agree. Settings, not the URL, own the site default.
	event.locals.locale =
		path === '/offline'
			? DEFAULT_LOCALE
			: resolveLocale({
					query: event.url.searchParams.get('locale'),
					cookie: event.cookies.get('cs_locale'),
					stored: getAppSetting('locale'),
					displayLocale: env('DISPLAY_LOCALE'),
					acceptLanguage: event.request.headers.get('accept-language')
				});

	const resolveWithLang = () =>
		resolve(event, {
			transformPageChunk: ({ html }) => html.replace('%lang%', event.locals.locale)
		});

	// Public, data-free offline shell; no logbook or authenticated layout data is embedded.
	if (path === '/offline') return finish(await resolveWithLang(), path, routeId);

	if (path === '/health' || path.startsWith('/health/')) {
		return finish(await resolve(event), path, routeId);
	}

	// `POST /api/logbook/csv` authenticates itself with CSV_INGEST_TOKEN, so it answers its own
	// 401/503. The browser gate below would report 401 for a missing token, hiding the 503 that
	// tells an operator to set one.
	if (path === '/api/logbook/csv' || routeId === '/api/logbook/csv') {
		return finish(await resolveWithLang(), path, routeId);
	}

	// Worker can trigger sync with shared secret even when password gate is on
	if (path === '/api/sync' || routeId === '/api/sync') {
		const secret = configuredSessionSecret();
		const header = event.request.headers.get('x-worker-secret');
		if (secret && verifySharedSecret(header, secret)) {
			return finish(await resolveWithLang(), path, routeId);
		}
	}

	const token = event.cookies.get(sessionCookieName());
	const authed = verifySessionToken(token);
	event.locals.authed = !isAuthEnabled() || authed;

	const isProtected = isProtectedPath(path) || (routeId !== '' && isProtectedPath(routeId));
	const isPublic = PUBLIC.has(path) && (routeId === '' || PUBLIC.has(routeId));
	if (isAuthEnabled() && isProtected && !isPublic && !authed) {
		if (path.startsWith('/api/') || routeId.startsWith('/api/')) {
			return new Response(JSON.stringify({ error: 'Unauthorized' }), {
				status: 401,
				headers: { 'content-type': 'application/json', ...SECURITY_HEADERS }
			});
		}
		return finish(
			new Response(null, {
				status: 303,
				headers: { location: `/login?next=${encodeURIComponent(path)}` }
			}),
			path,
			routeId
		);
	}

	return finish(await resolveWithLang(), path, routeId);
};
