import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
	compareSemver,
	getLatestVersion,
	isNewerVersion,
	normalizeVersionTag,
	parseSemver,
	parseUpdateCheck,
	refreshLatestVersion,
	resetVersionCheckCache,
	updateCheckEnabled
} from './versionCheck';

describe('versionCheck semver helpers', () => {
	it('parses stable versions with or without leading v', () => {
		expect(parseSemver('v1.1.3')).toEqual([1, 1, 3]);
		expect(parseSemver('0.14.2')).toEqual([0, 14, 2]);
		expect(parseSemver('  v2.0.10  ')).toEqual([2, 0, 10]);
	});

	it('rejects dev, prerelease, and malformed strings', () => {
		expect(parseSemver('dev')).toBeNull();
		expect(parseSemver('v1.2.0-rc.1')).toBeNull();
		expect(parseSemver('1.2')).toBeNull();
		expect(parseSemver('')).toBeNull();
		expect(parseSemver(null)).toBeNull();
	});

	it('normalizes tags to include a leading v', () => {
		expect(normalizeVersionTag('1.1.4')).toBe('v1.1.4');
		expect(normalizeVersionTag('v1.1.4')).toBe('v1.1.4');
		expect(normalizeVersionTag('dev')).toBeNull();
	});

	it('compares semver tuples numerically', () => {
		expect(compareSemver([1, 1, 4], [1, 1, 3])).toBeGreaterThan(0);
		expect(compareSemver([1, 10, 0], [1, 2, 9])).toBeGreaterThan(0);
		expect(compareSemver([2, 0, 0], [1, 99, 99])).toBeGreaterThan(0);
		expect(compareSemver([1, 1, 3], [1, 1, 3])).toBe(0);
		expect(compareSemver([1, 1, 2], [1, 1, 3])).toBeLessThan(0);
	});

	it('reports newer versions only when strictly greater', () => {
		expect(isNewerVersion('v1.1.4', 'v1.1.3')).toBe(true);
		expect(isNewerVersion('v1.1.3', 'v1.1.3')).toBe(false);
		expect(isNewerVersion('v1.1.2', 'v1.1.3')).toBe(false);
		expect(isNewerVersion('v1.1.4', 'dev')).toBe(false);
		expect(isNewerVersion('v1.2.0-beta.1', 'v1.1.3')).toBe(false);
	});
});

describe('refreshLatestVersion & getLatestVersion', () => {
	beforeEach(() => {
		resetVersionCheckCache();
	});

	it('caches a valid GitHub release tag and returns it when newer', async () => {
		const mockFetch = vi.fn<typeof fetch>().mockResolvedValue(
			new Response(JSON.stringify({ tag_name: 'v1.1.4' }), {
				status: 200,
				headers: { 'content-type': 'application/json' }
			})
		);

		const tag = await refreshLatestVersion(mockFetch, () => 1000);
		expect(tag).toBe('v1.1.4');
		const opts = { enabled: true, fetchImpl: mockFetch, now: () => 2000 };
		expect(getLatestVersion('v1.1.3', opts)).toBe('v1.1.4');
		expect(getLatestVersion('v1.1.4', opts)).toBeNull();
		expect(getLatestVersion('v1.2.0', opts)).toBeNull();
		expect(getLatestVersion('dev', opts)).toBeNull();
		expect(mockFetch).toHaveBeenCalledTimes(1);
	});

	it('handles non-OK responses and network errors without throwing', async () => {
		const errorFetch = vi.fn<typeof fetch>().mockResolvedValue(new Response('', { status: 403 }));
		expect(await refreshLatestVersion(errorFetch, () => 1000)).toBeNull();

		const rejectFetch = vi.fn<typeof fetch>().mockRejectedValue(new Error('offline'));
		expect(await refreshLatestVersion(rejectFetch, () => 1000)).toBeNull();
	});

	it('preserves the last known tag if a later refresh fails', async () => {
		const okFetch = vi
			.fn<typeof fetch>()
			.mockResolvedValue(new Response(JSON.stringify({ tag_name: '1.1.4' }), { status: 200 }));
		expect(await refreshLatestVersion(okFetch, () => 1000)).toBe('v1.1.4');

		const failFetch = vi.fn<typeof fetch>().mockRejectedValue(new Error('timeout'));
		expect(await refreshLatestVersion(failFetch, () => 2000)).toBe('v1.1.4');
		expect(
			getLatestVersion('v1.1.3', { enabled: true, fetchImpl: failFetch, now: () => 3000 })
		).toBe('v1.1.4');
	});
});

describe('UPDATE_CHECK opt-out', () => {
	beforeEach(() => {
		resetVersionCheckCache();
	});
	it('is on by default and off for off, false, no, or 0', () => {
		for (const value of [undefined, null, '', 'on', 'true', '1']) {
			expect(parseUpdateCheck(value)).toBe(true);
		}
		for (const value of ['off', 'false', 'no', '0', ' OFF ']) {
			expect(parseUpdateCheck(value)).toBe(false);
		}
	});

	it('reads UPDATE_CHECK from the environment (off for the unit test run)', () => {
		expect(updateCheckEnabled()).toBe(false);
	});

	it('never fetches and shows only the installed version when disabled', async () => {
		const okFetch = vi
			.fn<typeof fetch>()
			.mockResolvedValue(new Response(JSON.stringify({ tag_name: 'v1.1.4' }), { status: 200 }));
		await refreshLatestVersion(okFetch, () => 1000);
		okFetch.mockClear();

		expect(
			getLatestVersion('v1.1.3', { enabled: false, fetchImpl: okFetch, now: () => 1e12 })
		).toBeNull();
		// No `enabled` override: falls back to UPDATE_CHECK, which vitest.config.ts sets to off.
		expect(getLatestVersion('v1.1.3', { fetchImpl: okFetch, now: () => 1e12 })).toBeNull();
		expect(okFetch).not.toHaveBeenCalled();
	});

	it('starts a background refresh when enabled and the cache is cold', async () => {
		const okFetch = vi
			.fn<typeof fetch>()
			.mockResolvedValue(new Response(JSON.stringify({ tag_name: 'v1.1.4' }), { status: 200 }));
		expect(
			getLatestVersion('v1.1.3', { enabled: true, fetchImpl: okFetch, now: () => 1000 })
		).toBeNull();
		expect(okFetch).toHaveBeenCalledTimes(1);
		await vi.waitFor(() =>
			expect(
				getLatestVersion('v1.1.3', { enabled: true, fetchImpl: okFetch, now: () => 1000 })
			).toBe('v1.1.4')
		);
		expect(okFetch).toHaveBeenCalledTimes(1);
	});
});
