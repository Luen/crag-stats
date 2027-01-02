import { beforeEach, expect, it, vi } from 'vitest';
import { eq } from 'drizzle-orm';
import fixture from './providers/bloknote/fixtures/ticks.synthetic.json';
import type { FetchLike } from './providers/bloknote/atproto';
import { runBloknoteSync } from './bloknoteSync';
import { getDashboardStats, listLogbook } from './analytics';
import { ingestLogbookCsv } from './csvIngest';
import { db } from './db';
import { countOtherSourceAscents } from './logbookSync';
import { listProjects } from './projects';
import { getRewindSummary } from './rewind';
import { ascents, osmElementCache, routes } from './db/schema';
import { wipeAllData } from './wipe';

const mode = vi.hoisted(() => ({ value: 'bloknote' }));
vi.mock('./env', async (original) => ({
	...(await original<typeof import('./env')>()),
	logbookMode: () => mode.value
}));

const DID = 'did:plc:aaaaaaaaaaaaaaaaaaaaaaaa';
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });

const overpassCalls = { n: 0 };
const placeCalls = { n: 0 };

/** Synthetic copies of Bloknote's place files: one area, one sector, and two routes. */
const places: Record<string, unknown> = {
	'osm-index/node-1001.json': { '1001': 'europe/france/paca/hautes-alpes/crag/sector/diedre' },
	'osm-index/way-978.json': { '2002': 'oceania/australia/new-south-wales/crack' },
	'world/europe/france/data.json': { type: 'geographic', name: 'france' },
	'world/europe/france/paca/data.json': { type: 'geographic', name: 'paca' },
	'world/europe/france/paca/hautes-alpes/data.json': { type: 'geographic', name: 'hautes-alpes' },
	'world/europe/france/paca/hautes-alpes/subtree.json': {
		crag: { type: 'relation', tags: { climbing: 'area', name: 'Synthetic Crag' } },
		'crag/sector': { type: 'relation', tags: { climbing: 'crag', name: 'Synthetic Sector' } }
	},
	'world/oceania/australia/data.json': { type: 'geographic', name: 'australia' },
	'world/oceania/australia/new-south-wales/data.json': { type: 'geographic', name: 'nsw' }
};

function fakeNetwork(opts: {
	records: unknown[];
	overpass?: unknown;
	pdsStatus?: number;
	placesDown?: boolean;
	now?: number;
}) {
	const fetchImpl: FetchLike = async (url) => {
		if (url.startsWith('https://plc.directory/')) {
			return json({
				id: DID,
				alsoKnownAs: ['at://climber.example.com'],
				service: [
					{
						id: '#atproto_pds',
						type: 'AtprotoPersonalDataServer',
						serviceEndpoint: 'https://pds.example.com'
					}
				]
			});
		}
		if (url.startsWith('https://pds.example.com/')) {
			return json({ records: opts.records }, opts.pdsStatus ?? 200);
		}
		if (url.startsWith('https://bloknote.org/api/')) {
			placeCalls.n++;
			if (opts.placesDown) return json({}, 503);
			const file = places[url.slice('https://bloknote.org/api/'.length)];
			return file ? json(file) : new Response('<!doctype html>', { status: 404 });
		}
		overpassCalls.n++;
		return json(opts.overpass ?? fixture.overpass);
	};
	return {
		fetch: fetchImpl,
		handle: DID,
		sleep: async () => {},
		now: () => opts.now ?? Date.parse('2026-12-15T00:00:00.000Z')
	};
}

const bloknoteRows = () => db.select().from(ascents).where(eq(ascents.provider, 'bloknote')).all();

beforeEach(() => {
	wipeAllData();
	mode.value = 'bloknote';
	overpassCalls.n = 0;
	placeCalls.n = 0;
});

it('upserts every public tick, then prunes ticks deleted upstream', async () => {
	const first = await runBloknoteSync(fakeNetwork({ records: fixture.records }));
	expect(first).toMatchObject({ skipped: false, count: 3 });
	expect(bloknoteRows()).toHaveLength(3);

	await runBloknoteSync(fakeNetwork({ records: fixture.records.slice(1) }));
	const left = bloknoteRows().map((r) => r.externalId);
	expect(left).toEqual(expect.arrayContaining([fixture.records[1].uri, fixture.records[2].uri]));
	expect(left).not.toContain(fixture.records[0].uri);
	expect(db.select().from(routes).where(eq(routes.externalId, 'osm:node/1001')).all()).toHaveLength(
		0
	);
});

it('reuses cached OSM routes for a week, then refreshes them', async () => {
	await runBloknoteSync(fakeNetwork({ records: fixture.records }));
	expect(overpassCalls.n).toBe(1);
	await runBloknoteSync(
		fakeNetwork({ records: fixture.records, now: Date.parse('2026-12-21T00:00:00.000Z') })
	);
	expect(overpassCalls.n).toBe(1);
	expect(bloknoteRows()).toHaveLength(3);
	await runBloknoteSync(
		fakeNetwork({ records: fixture.records, now: Date.parse('2026-12-23T00:00:00.000Z') })
	);
	expect(overpassCalls.n).toBe(2);
});

it('wipe clears the OSM cache', async () => {
	await runBloknoteSync(fakeNetwork({ records: fixture.records }));
	wipeAllData();
	expect(db.select().from(osmElementCache).all()).toHaveLength(0);
});

it('keeps existing rows for ticks whose OSM element is missing from the lookup', async () => {
	await runBloknoteSync(fakeNetwork({ records: fixture.records }));
	const result = await runBloknoteSync(
		fakeNetwork({ records: fixture.records.slice(0, 2), overpass: { elements: [] } })
	);
	// node/1001 is cached and fresh, so it still maps; nothing new was unseen.
	expect(result).toMatchObject({ count: 2 });
	expect(bloknoteRows()).toHaveLength(2);
});

it('keeps rows for unseen OSM elements that Overpass does not return', async () => {
	await runBloknoteSync(fakeNetwork({ records: fixture.records }));
	// Forget the lookups so both OSM elements are unseen again.
	db.delete(osmElementCache).run();
	const result = await runBloknoteSync(
		fakeNetwork({ records: fixture.records, overpass: { elements: [] } })
	);
	expect(result).toMatchObject({ skippedTicks: { osmMissing: 2 } });
	expect(bloknoteRows()).toHaveLength(3);
});

it('never prunes after a failed page', async () => {
	await runBloknoteSync(fakeNetwork({ records: fixture.records }));
	await expect(runBloknoteSync(fakeNetwork({ records: [], pdsStatus: 502 }))).rejects.toThrow(
		'Could not list Bloknote ticks'
	);
	expect(bloknoteRows()).toHaveLength(3);
});

it('refuses to prune when every listed record was unusable', async () => {
	await runBloknoteSync(fakeNetwork({ records: fixture.records }));
	await expect(
		runBloknoteSync(fakeNetwork({ records: [{ uri: 'at://x', value: { outcome: 'send' } }] }))
	).rejects.toThrow();
	expect(bloknoteRows()).toHaveLength(3);
});

it('prunes everything only when the account really lists no ticks', async () => {
	await runBloknoteSync(fakeNetwork({ records: fixture.records }));
	await runBloknoteSync(fakeNetwork({ records: [] }));
	expect(bloknoteRows()).toHaveLength(0);
});

const routePlace = (externalId: string) =>
	db
		.select({
			country: routes.country,
			crag: routes.cragName,
			path: routes.cragPath,
			sector: routes.parentName
		})
		.from(routes)
		.where(eq(routes.externalId, externalId))
		.get();
const diedre = {
	country: 'France',
	crag: 'Synthetic Crag',
	path: 'France > Synthetic Crag > Synthetic Sector',
	sector: 'Synthetic Sector'
};

it('files OSM routes under their country, crag, and sector, then reuses the answer', async () => {
	await runBloknoteSync(fakeNetwork({ records: fixture.records }));
	expect(routePlace('osm:node/1001')).toEqual(diedre);
	expect(routePlace('osm:way/2002')).toEqual({
		country: 'Australia',
		crag: null,
		path: null,
		sector: null
	});
	const calls = placeCalls.n;
	await runBloknoteSync(fakeNetwork({ records: fixture.records }));
	expect(placeCalls.n).toBe(calls);
});

it('syncs without places while Bloknote is down, then fills them in', async () => {
	const down = await runBloknoteSync(fakeNetwork({ records: fixture.records, placesDown: true }));
	expect(down).toMatchObject({ skipped: false, count: 3 });
	expect(routePlace('osm:node/1001')).toMatchObject({ country: null, crag: null });
	await runBloknoteSync(fakeNetwork({ records: fixture.records }));
	expect(routePlace('osm:node/1001')).toEqual(diedre);
});

it('keeps known places through an OSM refresh and a later Bloknote outage', async () => {
	await runBloknoteSync(fakeNetwork({ records: fixture.records }));
	const before = placeCalls.n;
	await runBloknoteSync(
		fakeNetwork({
			records: fixture.records,
			placesDown: true,
			now: Date.parse('2027-02-15T00:00:00.000Z')
		})
	);
	expect(overpassCalls.n).toBe(2);
	expect(placeCalls.n).toBeGreaterThan(before);
	expect(routePlace('osm:node/1001')).toEqual(diedre);
});

it('reports an Overpass timeout instead of saving an empty logbook as a success', async () => {
	const overpass = { elements: [], remark: 'runtime error: Query timed out' };
	await expect(
		runBloknoteSync(fakeNetwork({ records: fixture.records, overpass }))
	).rejects.toThrow('Could not look up OpenStreetMap routes');
	expect(db.select().from(osmElementCache).all()).toHaveLength(0);
	// Nothing was cached as missing, so the next sync asks again.
	expect(await runBloknoteSync(fakeNetwork({ records: fixture.records }))).toMatchObject({
		count: 3
	});
});

it('never links a Bloknote ascent to theCrag', async () => {
	// Two bailed attempts on different days also make the unmapped route a project.
	const attempt = fixture.records[1];
	const again = {
		uri: `${attempt.uri}b`,
		value: { ...attempt.value, climbedAt: '2025-08-20T00:00:00.000Z' }
	};
	await runBloknoteSync(fakeNetwork({ records: [...fixture.records, again] }));
	const pages = [listLogbook().rows, getDashboardStats(), listProjects(), getRewindSummary(2026)];
	expect(listLogbook().rows.map((r) => r.url)).toContain('https://www.openstreetmap.org/node/1001');
	expect(JSON.stringify(pages)).not.toMatch(/thecrag\.com\/[^"]*(at:|osm:|name:)/);
});

it('refuses CSV uploads while Bloknote owns the logbook, and counts rows left by a switch', async () => {
	const csv = Buffer.from(
		'Route Name,Ascent ID,Ascent Type,Route Grade,Route ID,Ascent Date\nA,1,Onsight,20,9,2026-01-01\n'
	);
	expect(() => ingestLogbookCsv(csv)).toThrowError(expect.objectContaining({ reason: 'disabled' }));
	mode.value = 'csv';
	ingestLogbookCsv(csv);
	expect(countOtherSourceAscents()).toBe(0);
	mode.value = 'bloknote';
	expect(countOtherSourceAscents()).toBe(1);
	await runBloknoteSync(fakeNetwork({ records: fixture.records }));
	expect(countOtherSourceAscents()).toBe(1);
});
