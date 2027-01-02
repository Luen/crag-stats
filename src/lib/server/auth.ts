import { createHmac, timingSafeEqual } from 'node:crypto';
import { timingSafeEqualString, verifySharedSecret } from './cryptoCompare';
import { env } from './env';

export { verifySharedSecret };

const COOKIE = 'crag_stats_session';

const INSECURE_SESSION_SECRETS = new Set([
	'dev-insecure-session-secret',
	'change-me-to-a-long-random-string',
	'replace-with-a-long-random-secret'
]);

/** Decode pathname the same way SvelteKit matches routes (preserving %25); null if malformed. */
export function decodePathname(pathname: string): string | null {
	try {
		return pathname.split('%25').map(decodeURI).join('%25');
	} catch {
		return null;
	}
}

/**
 * Configured session signing secret, or null when unset, blank, or a known template placeholder.
 * Callers must fail closed instead of falling back to a hardcoded secret.
 */
export function configuredSessionSecret(): string | null {
	const raw = env('SESSION_SECRET').trim();
	if (!raw || INSECURE_SESSION_SECRETS.has(raw)) return null;
	return raw;
}

export type AuthScope = 'settings' | 'all';

export function isAuthEnabled() {
	return Boolean(env('APP_PASSWORD').trim());
}

/** `settings` = protect admin surfaces only; `all` = entire UI. Default settings. */
export function authScope(): AuthScope {
	const raw = env('AUTH_SCOPE', 'settings').trim().toLowerCase();
	return raw === 'all' ? 'all' : 'settings';
}

/** Paths that require a session when AUTH_SCOPE=settings. */
export function isProtectedPath(pathname: string): boolean {
	if (!isAuthEnabled()) return false;
	if (authScope() === 'all') return true;
	const decoded = decodePathname(pathname);
	if (decoded === null) return true;
	if (decoded === '/settings' || decoded.startsWith('/settings/')) return true;
	// Browser-triggered sync should not be anonymous when a password is set
	if (decoded === '/api/sync' || decoded.startsWith('/api/sync/')) return true;
	return false;
}

/**
 * Constant-time password check (padded buffer compare — no fast hash of the
 * password). Login is also rate-limited in-process.
 */
export function verifyPassword(password: string) {
	const expected = env('APP_PASSWORD');
	if (!expected) return true;
	return timingSafeEqualString(password, expected);
}

export { safeRedirectPath } from './safeRedirect';

/**
 * `POST /api/sync` auth: the Docker worker's shared secret, or an owner session on a
 * password-protected install. When `APP_PASSWORD` is unset every visitor is `authed`, so a
 * session proves nothing there; only the secret may start a sync (#505).
 */
export function canTriggerSync(provided: string | null, sessionAuthed: boolean) {
	const key = configuredSessionSecret();
	if (key && verifySharedSecret(provided, key)) return true;
	return isAuthEnabled() && sessionAuthed;
}

export function createSessionToken() {
	const key = configuredSessionSecret();
	if (!key) {
		throw new Error(
			'SESSION_SECRET must be set to a random value (not a template placeholder) when APP_PASSWORD is enabled.'
		);
	}
	const exp = Date.now() + 1000 * 60 * 60 * 24 * 30; // 30 days
	const payload = `ok.${exp}`;
	const sig = createHmac('sha256', key).update(payload).digest('hex');
	return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined | null): boolean {
	if (!isAuthEnabled()) return true;
	const key = configuredSessionSecret();
	if (!key || !token) return false;
	const parts = token.split('.');
	if (parts.length !== 3) return false;
	const [ok, expStr, sig] = parts;
	if (ok !== 'ok') return false;
	const exp = Number(expStr);
	if (!exp || Date.now() > exp) return false;
	const payload = `${ok}.${expStr}`;
	const expected = createHmac('sha256', key).update(payload).digest('hex');
	try {
		return timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
	} catch {
		return false;
	}
}

export function sessionCookieName() {
	return COOKIE;
}

export function sessionCookieOptions() {
	return {
		path: '/',
		httpOnly: true,
		sameSite: 'lax' as const,
		secure: process.env.NODE_ENV === 'production',
		maxAge: 60 * 60 * 24 * 30
	};
}
