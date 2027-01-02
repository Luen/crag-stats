import { describe, expect, it } from 'vitest';
import fixture from './fixtures/ticks.synthetic.json';
import type { FetchLike } from './atproto';
import { parseOverpassResponse, type OsmElementRef } from './osm';
import {
	isFresh,
	memoryOsmCache,
	OSM_FRESH_MS,
	OSM_MISSING_RETRY_MS,
	planOsmFetch,
	resolveOsmRoutes,
	type OsmCacheEntry
} from './osmCache';

const NOW = Date.parse('2026-12-15T00:00:00.000Z');
const ago = (ms: number) => new Date(NOW - ms).toISOString();
const info = parseOverpassResponse(fixture.overpass).get('node/1001')!;
const node = (id: number): OsmElementRef => ({ type: 'node', id });
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });

function overpass(body: unknown = fixture.overpass, status = 200) {
	const calls: string[] = [];
	const fetchImpl: FetchLike = async (_url, init) => {
		calls.push(String(init?.body ?? ''));
		return json(body, status);
	};
	return { fetch: fetchImpl, calls };
}

describe('freshness', () => {
	it('keeps route info for a week and retries "not returned" after a day', () => {
		expect(isFresh({ info, fetchedAt: ago(OSM_FRESH_MS - 1) }, NOW)).toBe(true);
		expect(isFresh({ info, fetchedAt: ago(OSM_FRESH_MS) }, NOW)).toBe(false);
		expect(isFresh({ info: null, fetchedAt: ago(OSM_MISSING_RETRY_MS - 1) }, NOW)).toBe(true);
		expect(isFresh({ info: null, fetchedAt: ago(OSM_MISSING_RETRY_MS) }, NOW)).toBe(false);
		expect(isFresh({ info, fetchedAt: 'not a date' }, NOW)).toBe(false);
		expect(isFresh({ info, fetchedAt: ago(-60_000) }, NOW)).toBe(false);
	});

	it('fetches unseen elements and caps stale refreshes to one request, oldest first', () => {
		const cached = new Map<string, OsmCacheEntry>();
		for (let id = 1; id <= 1000; id++) {
			cached.set(`node/${id}`, { info, fetchedAt: ago(OSM_FRESH_MS + id) });
		}
		cached.set('node/2000', { info, fetchedAt: ago(0) });
		const refs = [...Array.from({ length: 1000 }, (_, i) => node(i + 1)), node(2000), node(3000)];
		const { unseen, stale } = planOsmFetch(refs, cached, NOW);
		expect(unseen).toEqual([node(3000)]);
		expect(stale).toHaveLength(999);
		expect(stale[0]).toEqual(node(1000)); // oldest first
		expect(stale).not.toContainEqual(node(2000));
	});
});

describe('resolveOsmRoutes', () => {
	it('stores answers, including elements Overpass did not return', async () => {
		const cache = memoryOsmCache();
		const net = overpass();
		const out = await resolveOsmRoutes([node(1001), node(9999)], {
			fetch: net.fetch,
			cache,
			now: () => NOW
		});
		expect(out.get('node/1001')?.name).toBe('Synthetic Dièdre');
		expect(out.has('node/9999')).toBe(false);
		expect(cache.read([node(9999)]).get('node/9999')).toEqual({
			info: null,
			fetchedAt: new Date(NOW).toISOString()
		});
	});

	it('sends no request while every element is fresh', async () => {
		const cache = memoryOsmCache(new Map([['node/1001', { info, fetchedAt: ago(1000) }]]));
		const net = overpass();
		const out = await resolveOsmRoutes([node(1001)], { fetch: net.fetch, cache, now: () => NOW });
		expect(net.calls).toHaveLength(0);
		expect(out.get('node/1001')).toEqual(info);
	});

	it('keeps the cached answer when a stale refresh fails or leaves the element out', async () => {
		const stale = () =>
			memoryOsmCache(new Map([['node/1001', { info, fetchedAt: ago(OSM_FRESH_MS * 2) }]]));
		const failed = await resolveOsmRoutes([node(1001)], {
			fetch: overpass({}, 504).fetch,
			cache: stale(),
			now: () => NOW
		});
		expect(failed.get('node/1001')).toEqual(info);

		const cache = stale();
		const empty = await resolveOsmRoutes([node(1001)], {
			fetch: overpass({ elements: [] }).fetch,
			cache,
			now: () => NOW
		});
		expect(empty.get('node/1001')).toEqual(info);
		expect(cache.read([node(1001)]).get('node/1001')?.fetchedAt).toBe(new Date(NOW).toISOString());
	});

	it('throws when an unseen element cannot be looked up', async () => {
		await expect(
			resolveOsmRoutes([node(1001)], {
				fetch: overpass({}, 504).fetch,
				cache: memoryOsmCache(),
				now: () => NOW
			})
		).rejects.toThrow('Could not look up OpenStreetMap routes');
	});
});
