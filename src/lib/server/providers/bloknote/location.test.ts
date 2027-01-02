import { describe, expect, it } from 'vitest';
import type { FetchLike } from './atproto';
import {
	areaName,
	BLOKNOTE_API,
	countryFromName,
	countryFromSlug,
	LOCATION_FRESH_MS,
	LOCATION_MISSING_RETRY_MS,
	LOCATION_STALE_BATCH,
	memoryLocationCache,
	resolveLocations
} from './location';
import { mapBloknoteTick } from './map';
import type { OsmElementRef } from './osm';

const NOW = Date.parse('2026-12-27T00:00:00.000Z');
const ago = (ms: number) => new Date(NOW - ms).toISOString();
const node = (id: number): OsmElementRef => ({ type: 'node', id });

function site(files: Record<string, unknown>, status = 200) {
	const calls: string[] = [];
	const fetchImpl: FetchLike = async (url) => {
		const path = url.slice(BLOKNOTE_API.length + 1);
		calls.push(path);
		if (status !== 200) return new Response('', { status });
		return path in files
			? new Response(JSON.stringify(files[path]))
			: new Response('<!doctype html>', { status: 404 });
	};
	return { fetch: fetchImpl, calls };
}

describe('countries', () => {
	it('reads the country segment, including below the Americas subregions', () => {
		expect(countryFromSlug('europe/france/ain/route')).toBe('France');
		expect(countryFromSlug('americas/north/united-states/utah/route')).toBe('United States');
		expect(countryFromSlug('europe/bosnia-and-herzegovina/route')).toBe('Bosnia and Herzegovina');
		expect(countryFromSlug('africa/cote-divoire/route')).toBe("Côte d'Ivoire");
	});

	it('never takes the route itself for a country', () => {
		expect(countryFromSlug('europe/some-route')).toBeNull();
		expect(countryFromSlug('americas/north/some-route')).toBeNull();
		expect(countryFromSlug('')).toBeNull();
	});

	it('accepts only real countries from free text, spelled like the slugs', () => {
		expect(countryFromName('australia')).toBe('Australia');
		expect(countryFromName('USA')).toBe('United States');
		expect(countryFromName('Bosnia & Herzegovina')).toBe('Bosnia and Herzegovina');
		expect(countryFromName('Türkiye')).toBe('Turkey');
		expect(countryFromName('Côte d’Ivoire')).toBe("Côte d'Ivoire");
		for (const other of ['Railay', 'Colorado', 'European Union', 'Unknown Region', '', null]) {
			expect(countryFromName(other)).toBeNull();
		}
	});
});

describe('areaName', () => {
	it('skips regions, routes, and unnamed areas', () => {
		expect(areaName({ type: 'relation', tags: { climbing: 'area', name: ' Beru ' } })).toBe('Beru');
		expect(areaName({ type: 'geographic', name: 'ain' })).toBeNull();
		expect(areaName({ type: 'way', tags: { climbing: 'route', name: 'R' } })).toBeNull();
		expect(areaName({ type: 'relation', tags: { climbing: 'crag' } })).toBeNull();
		expect(areaName(undefined)).toBeNull();
	});
});

describe('resolveLocations', () => {
	it('finds areas on both sides of the four-segment split, reading each file once', async () => {
		const net = site({
			'osm-index/node-1.json': {
				'1': 'asia/laos/thakhek/wall/r1',
				'1025': 'asia/laos/thakhek/wall/slab/r2'
			},
			'world/asia/laos/data.json': { type: 'geographic', name: 'laos' },
			'world/asia/laos/thakhek/data.json': {
				type: 'relation',
				tags: { climbing: 'area', name: 'Thakhek' }
			},
			'world/asia/laos/thakhek/wall/data.json': {
				type: 'relation',
				tags: { climbing: 'crag', name: 'Wall' }
			},
			'world/asia/laos/thakhek/wall/subtree.json': {
				slab: { type: 'relation', tags: { climbing: 'crag' } }
			}
		});
		const out = await resolveLocations([node(1), node(1025), node(1)], {
			fetch: net.fetch,
			cache: memoryLocationCache(),
			now: () => NOW
		});
		const expected = { country: 'Laos', areas: ['Thakhek', 'Wall'] };
		expect(out.get('node/1')).toEqual(expected);
		expect(out.get('node/1025')).toEqual(expected); // the unnamed slab is skipped
		expect(new Set(net.calls).size).toBe(net.calls.length);
	});

	it('caches "not listed" for a week but never forgets a known location', async () => {
		const cache = memoryLocationCache();
		const known = { country: 'Laos', areas: ['Thakhek'] };
		cache.writeLocations([{ ref: node(1), location: known }], ago(LOCATION_FRESH_MS));
		cache.writeLocations([{ ref: node(2), location: null }], ago(LOCATION_MISSING_RETRY_MS - 1));
		const net = site({});
		const out = await resolveLocations([node(1), node(2)], {
			fetch: net.fetch,
			cache,
			now: () => NOW
		});
		expect(net.calls).toEqual(['osm-index/node-1.json']);
		expect(out).toEqual(new Map([['node/1', known]]));
	});

	it('stops at the first failure without caching or throwing', async () => {
		const cache = memoryLocationCache();
		const refs = Array.from({ length: 100 }, (_, i) => node(i + 1));
		for (const status of [429, 500]) {
			const net = site({}, status);
			const out = await resolveLocations(refs, { fetch: net.fetch, cache, now: () => NOW });
			expect(out.size).toBe(0);
			expect(net.calls.length).toBeLessThanOrEqual(4);
		}
		expect(cache.readLocations(refs).size).toBe(0);
	});

	it('keeps a known crag, and caches nothing, while place files are out of step', async () => {
		const cache = memoryLocationCache();
		const known = { country: 'Laos', areas: ['Thakhek'] };
		cache.writeLocations([{ ref: node(1), location: known }], ago(LOCATION_FRESH_MS));
		const net = site({
			'osm-index/node-1.json': { '1': 'asia/laos/renamed/r1', '1025': 'asia/laos/renamed/r2' },
			'world/asia/laos/data.json': { type: 'geographic', name: 'laos' }
		});
		const refs = [node(1), node(1025)];
		const out = await resolveLocations(refs, { fetch: net.fetch, cache, now: () => NOW });
		expect(out.get('node/1')).toEqual(known);
		expect(out.get('node/1025')).toEqual({ country: 'Laos', areas: [] });
		const cached = cache.readLocations(refs);
		expect(cached.get('node/1')?.fetchedAt).toBe(ago(LOCATION_FRESH_MS));
		expect(cached.has('node/1025')).toBe(false);
	});

	it('spreads out rechecks of old locations', async () => {
		const cache = memoryLocationCache();
		const refs = Array.from({ length: LOCATION_STALE_BATCH + 50 }, (_, i) => node(i + 1));
		cache.writeLocations(
			refs.map((ref) => ({ ref, location: { country: 'Laos', areas: [] } })),
			ago(LOCATION_FRESH_MS)
		);
		const net = site({});
		const out = await resolveLocations(refs, { fetch: net.fetch, cache, now: () => NOW });
		expect(net.calls).toHaveLength(LOCATION_STALE_BATCH);
		expect(out.size).toBe(refs.length);
	});

	it('ignores unsafe slugs', async () => {
		const net = site({ 'osm-index/node-1.json': { '1': 'europe/../../secret/route' } });
		const out = await resolveLocations([node(1)], {
			fetch: net.fetch,
			cache: memoryLocationCache(),
			now: () => NOW
		});
		expect(out.size).toBe(0);
		expect(net.calls).toHaveLength(1);
	});
});

it('files a lone crag hint as a crag, and a lone country as a country', () => {
	const route = (locationHint: string[]) => {
		const r = mapBloknoteTick({ uri: 'at://x', value: { name: 'R', locationHint } }, new Map());
		return r.ok ? [r.ascent.route.country, r.ascent.route.cragName] : null;
	};
	expect(route(['Railay'])).toEqual([null, 'Railay']);
	expect(route(['Thailand'])).toEqual(['Thailand', null]);
	expect(route(['Thailand', 'Krabi', 'Railay'])).toEqual(['Thailand', 'Railay']);
});
