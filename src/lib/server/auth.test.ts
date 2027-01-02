import { createHmac } from 'node:crypto';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { timingSafeEqualString, verifySharedSecret } from './cryptoCompare';
import { safeRedirectPath } from './safeRedirect';
import {
	canTriggerSync,
	configuredSessionSecret,
	createSessionToken,
	decodePathname,
	isProtectedPath,
	verifySessionToken
} from './auth';
import {
	_resetLoginRateLimitForTests,
	checkLoginAllowed,
	noteLoginAttempt,
	noteLoginFailure,
	noteLoginSuccess
} from './loginRateLimit';

describe('safeRedirectPath', () => {
	it('allows relative paths with query', () => {
		expect(safeRedirectPath('/settings')).toBe('/settings');
		expect(safeRedirectPath('/logbook?style=sport')).toBe('/logbook?style=sport');
	});

	it('rejects open redirects', () => {
		expect(safeRedirectPath('https://evil.example')).toBe('/');
		expect(safeRedirectPath('//evil.example')).toBe('/');
		expect(safeRedirectPath('/\\evil')).toBe('/');
		expect(safeRedirectPath('settings')).toBe('/');
		expect(safeRedirectPath('@evil')).toBe('/');
	});

	it('uses fallback', () => {
		expect(safeRedirectPath(null, '/settings')).toBe('/settings');
		expect(safeRedirectPath('//x', '/settings')).toBe('/settings');
	});
});

describe('timingSafeEqualString', () => {
	it('matches equal strings including empty', () => {
		expect(timingSafeEqualString('secret', 'secret')).toBe(true);
		expect(timingSafeEqualString('', '')).toBe(true);
	});

	it('rejects unequal content and length (incl. NUL padding tricks)', () => {
		expect(timingSafeEqualString('secret', 'Secret')).toBe(false);
		expect(timingSafeEqualString('ab', 'a')).toBe(false);
		expect(timingSafeEqualString('a\0', 'a')).toBe(false);
	});
});

describe('verifySharedSecret', () => {
	it('accepts matching secrets', () => {
		expect(verifySharedSecret('abc', 'abc')).toBe(true);
	});

	it('rejects mismatches and empties', () => {
		expect(verifySharedSecret('abc', 'xyz')).toBe(false);
		expect(verifySharedSecret(null, 'abc')).toBe(false);
		expect(verifySharedSecret('abc', '')).toBe(false);
	});
});

describe('canTriggerSync', () => {
	const original = { secret: process.env.SESSION_SECRET, password: process.env.APP_PASSWORD };

	beforeEach(() => {
		process.env.SESSION_SECRET = 'worker-secret-for-tests';
		delete process.env.APP_PASSWORD;
	});

	afterEach(() => {
		process.env.SESSION_SECRET = original.secret ?? '';
		process.env.APP_PASSWORD = original.password ?? '';
	});

	it('accepts the worker secret', () => {
		expect(canTriggerSync('worker-secret-for-tests', false)).toBe(true);
	});

	it('rejects anonymous callers on an install with no password', () => {
		// With APP_PASSWORD unset every visitor is `authed`, which must not start a sync (#505).
		expect(canTriggerSync(null, true)).toBe(false);
		expect(canTriggerSync('wrong-secret', true)).toBe(false);
	});

	it('accepts an owner session only when a password is configured', () => {
		process.env.APP_PASSWORD = 'owner-password';
		expect(canTriggerSync(null, true)).toBe(true);
		expect(canTriggerSync(null, false)).toBe(false);
		expect(canTriggerSync('wrong-secret', false)).toBe(false);
	});

	it('fails closed when no secret is configured', () => {
		process.env.SESSION_SECRET = '';
		expect(canTriggerSync('anything', false)).toBe(false);
	});

	it('rejects template placeholders and the legacy fallback secret', () => {
		for (const bad of [
			'',
			'   ',
			'dev-insecure-session-secret',
			'change-me-to-a-long-random-string',
			'replace-with-a-long-random-secret'
		]) {
			process.env.SESSION_SECRET = bad;
			expect(canTriggerSync(bad, false)).toBe(false);
			expect(configuredSessionSecret()).toBeNull();
		}
	});
});

describe('decodePathname and isProtectedPath', () => {
	const original = { password: process.env.APP_PASSWORD, scope: process.env.AUTH_SCOPE };

	beforeEach(() => {
		process.env.APP_PASSWORD = 'owner-password';
		process.env.AUTH_SCOPE = 'settings';
	});

	afterEach(() => {
		process.env.APP_PASSWORD = original.password ?? '';
		process.env.AUTH_SCOPE = original.scope ?? '';
	});

	it('decodes percent-encoded segments while preserving %25 and rejecting malformed encoding', () => {
		expect(decodePathname('/%73ettings/export')).toBe('/settings/export');
		expect(decodePathname('/foo%252Fbar')).toBe('/foo%252Fbar');
		expect(decodePathname('/%ZZettings')).toBeNull();
	});

	it('protects encoded and malformed paths under AUTH_SCOPE=settings', () => {
		for (const p of [
			'/settings',
			'/settings/export',
			'/%73ettings',
			'/%73ettings/export',
			'/%73ettings/import-status',
			'/%61pi/sync',
			'/%ZZettings'
		]) {
			expect(isProtectedPath(p), p).toBe(true);
		}
		expect(isProtectedPath('/logbook')).toBe(false);
	});
});

describe('session tokens', () => {
	const original = { secret: process.env.SESSION_SECRET, password: process.env.APP_PASSWORD };

	beforeEach(() => {
		process.env.APP_PASSWORD = 'owner-password';
	});

	afterEach(() => {
		process.env.SESSION_SECRET = original.secret ?? '';
		process.env.APP_PASSWORD = original.password ?? '';
	});

	it('creates and verifies tokens with a random secret', () => {
		process.env.SESSION_SECRET = 'a-strong-random-session-secret-for-tests';
		const token = createSessionToken();
		expect(verifySessionToken(token)).toBe(true);
	});

	it('refuses creation and rejects forged tokens when SESSION_SECRET is unset or placeholder', () => {
		const forge = (key: string) => {
			const payload = `ok.${Date.now() + 60_000}`;
			return `${payload}.${createHmac('sha256', key).update(payload).digest('hex')}`;
		};
		for (const bad of ['', 'dev-insecure-session-secret', 'change-me-to-a-long-random-string']) {
			process.env.SESSION_SECRET = bad;
			expect(() => createSessionToken()).toThrow();
			expect(verifySessionToken(forge(bad || 'dev-insecure-session-secret'))).toBe(false);
		}
	});
});

describe('loginRateLimit', () => {
	it('locks after repeated failures', () => {
		_resetLoginRateLimitForTests();
		const key = 'ip:test-lock';
		for (let i = 0; i < 5; i++) {
			const r = noteLoginFailure(key);
			if (i < 4) expect(r.ok).toBe(true);
			else expect(r.ok).toBe(false);
		}
		const gate = checkLoginAllowed(key);
		expect(gate.ok).toBe(false);
		if (!gate.ok) expect(gate.retryAfterSec).toBeGreaterThan(0);
	});

	it('clears on success', () => {
		_resetLoginRateLimitForTests();
		const key = 'ip:test-ok';
		noteLoginFailure(key);
		noteLoginSuccess(key);
		expect(checkLoginAllowed(key).ok).toBe(true);
	});

	it('enforces min gap between attempts', () => {
		_resetLoginRateLimitForTests();
		const key = 'ip:test-gap';
		expect(checkLoginAllowed(key).ok).toBe(true);
		noteLoginAttempt(key);
		const gated = checkLoginAllowed(key);
		expect(gated.ok).toBe(false);
	});
});
