import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
	compareSemver,
	getLatestVersion,
	isNewerVersion,
	normalizeVersionTag,
	parseSemver,
	refreshLatestVersion,
	resetVersionCheckCache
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
		expect(getLatestVersion('v1.1.3', { now: () => 2000 })).toBe('v1.1.4');
		expect(getLatestVersion('v1.1.4', { now: () => 2000 })).toBeNull();
		expect(getLatestVersion('v1.2.0', { now: () => 2000 })).toBeNull();
		expect(getLatestVersion('dev', { now: () => 2000 })).toBeNull();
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
		expect(getLatestVersion('v1.1.3', { now: () => 3000 })).toBe('v1.1.4');
	});
});
