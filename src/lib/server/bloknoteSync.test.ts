import { beforeEach, expect, it } from 'vitest';
import { eq } from 'drizzle-orm';
import fixture from './providers/bloknote/fixtures/ticks.synthetic.json';
import type { FetchLike } from './providers/bloknote/atproto';
import { runBloknoteSync } from './bloknoteSync';
import { db } from './db';
import { ascents, routes } from './db/schema';
import { wipeAllData } from './wipe';

const DID = 'did:plc:aaaaaaaaaaaaaaaaaaaaaaaa';
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });

function fakeNetwork(opts: { records: unknown[]; overpass?: unknown; pdsStatus?: number }) {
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
		return json(opts.overpass ?? fixture.overpass);
	};
	return { fetch: fetchImpl, handle: DID, sleep: async () => {} };
}

const bloknoteRows = () => db.select().from(ascents).where(eq(ascents.provider, 'bloknote')).all();

beforeEach(() => {
	wipeAllData();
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

it('keeps existing rows for ticks whose OSM element is missing from the lookup', async () => {
	await runBloknoteSync(fakeNetwork({ records: fixture.records }));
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
