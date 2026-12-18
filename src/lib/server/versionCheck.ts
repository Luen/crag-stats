import { env } from './env';

const GITHUB_LATEST_RELEASE_URL = 'https://api.github.com/repos/Luen/crag-stats/releases/latest';
const SUCCESS_TTL_MS = 6 * 60 * 60 * 1000;
const ERROR_TTL_MS = 60 * 60 * 1000;
const FETCH_TIMEOUT_MS = 5000;

type SemverTuple = [number, number, number];

let cachedTag: string | null = null;
let expiresAt = 0;
let inFlight: Promise<string | null> | null = null;

/** Parse a stable `vX.Y.Z` or `X.Y.Z` semver string; returns null for dev/prerelease/invalid. */
export function parseSemver(version: string | null | undefined): SemverTuple | null {
	if (!version) return null;
	const match = /^v?(\d+)\.(\d+)\.(\d+)$/.exec(version.trim());
	if (!match) return null;
	return [Number(match[1]), Number(match[2]), Number(match[3])];
}

/** Normalize a valid semver string to `vX.Y.Z`. */
export function normalizeVersionTag(version: string | null | undefined): string | null {
	const parsed = parseSemver(version);
	if (!parsed) return null;
	return `v${parsed[0]}.${parsed[1]}.${parsed[2]}`;
}

export function compareSemver(a: SemverTuple, b: SemverTuple): number {
	if (a[0] !== b[0]) return a[0] - b[0];
	if (a[1] !== b[1]) return a[1] - b[1];
	return a[2] - b[2];
}

/** True when `candidate` is a strictly newer stable semver than `current`. */
export function isNewerVersion(candidate: string | null | undefined, current: string): boolean {
	const latest = parseSemver(candidate);
	const installed = parseSemver(current);
	if (!latest || !installed) return false;
	return compareSemver(latest, installed) > 0;
}

/** Fetch the latest GitHub release tag and update the in-memory cache. Never throws. */
export async function refreshLatestVersion(
	fetchImpl: typeof fetch = fetch,
	now = () => Date.now()
): Promise<string | null> {
	if (inFlight) return inFlight;

	inFlight = (async () => {
		try {
			const res = await fetchImpl(GITHUB_LATEST_RELEASE_URL, {
				headers: {
					Accept: 'application/vnd.github+json',
					'User-Agent': 'crag-stats'
				},
				signal: AbortSignal.timeout(FETCH_TIMEOUT_MS)
			});
			if (!res.ok) {
				expiresAt = now() + ERROR_TTL_MS;
				return cachedTag;
			}
			const body = (await res.json()) as { tag_name?: unknown };
			const tag = typeof body.tag_name === 'string' ? normalizeVersionTag(body.tag_name) : null;
			if (tag) {
				cachedTag = tag;
				expiresAt = now() + SUCCESS_TTL_MS;
			} else {
				expiresAt = now() + ERROR_TTL_MS;
			}
			return cachedTag;
		} catch {
			expiresAt = now() + ERROR_TTL_MS;
			return cachedTag;
		} finally {
			inFlight = null;
		}
	})();

	return inFlight;
}

const DISABLED_VALUES = new Set(['0', 'false', 'no', 'off']);

/** Parse an `UPDATE_CHECK` value: on unless it is `off`, `false`, `no`, or `0`. */
export function parseUpdateCheck(value: string | null | undefined): boolean {
	return !DISABLED_VALUES.has((value ?? '').trim().toLowerCase());
}

/**
 * Whether the GitHub release check may run, so owners who want no outbound request beyond
 * their opted-in providers can turn it off with `UPDATE_CHECK=off`.
 */
export function updateCheckEnabled(): boolean {
	return parseUpdateCheck(env('UPDATE_CHECK'));
}

/**
 * Return the latest GitHub release tag (`vX.Y.Z`) if it is strictly newer than `currentVersion`.
 * Never blocks SSR: stale/cold caches trigger a background refresh and return the last known value.
 * When the check is disabled it returns null and never calls `fetch`.
 */
export function getLatestVersion(
	currentVersion: string,
	options?: { enabled?: boolean; fetchImpl?: typeof fetch; now?: () => number }
): string | null {
	if (!(options?.enabled ?? updateCheckEnabled())) return null;
	if (!parseSemver(currentVersion)) return null;

	const now = options?.now ?? (() => Date.now());
	if (now() >= expiresAt && !inFlight) {
		void refreshLatestVersion(options?.fetchImpl ?? fetch, now);
	}

	return cachedTag && isNewerVersion(cachedTag, currentVersion) ? cachedTag : null;
}

/** Test-only helper to clear the in-memory release cache. */
export function resetVersionCheckCache(): void {
	cachedTag = null;
	expiresAt = 0;
	inFlight = null;
}
