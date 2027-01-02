import { describe, expect, it } from 'vitest';
import { wallClock } from '#lib/calendarDay';
import fixture from './fixtures/ticks.synthetic.json';
import {
	AtprotoError,
	didDocumentUrl,
	listAllRecords,
	normaliseActor,
	parseDidDocument,
	resolveIdentity,
	type FetchLike
} from './atproto';
import {
	ascentDay,
	frenchScore,
	gradeFields,
	mapBloknoteTick,
	tickTypeFor,
	unmappedRouteId
} from './map';
import {
	lookupOsmRoutes,
	overpassQuery,
	parseOsmClimbingTags,
	parseOsmLength,
	parseOverpassResponse
} from './osm';

const DID = 'did:plc:aaaaaaaaaaaaaaaaaaaaaaaa';
const osm = parseOverpassResponse(fixture.overpass);

const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

const didDoc = {
	id: DID,
	alsoKnownAs: ['at://climber.example.com'],
	service: [
		{
			id: '#atproto_pds',
			type: 'AtprotoPersonalDataServer',
			serviceEndpoint: 'https://pds.example.com'
		}
	]
};

describe('identity', () => {
	it('normalises handles and DIDs', () => {
		expect(normaliseActor('@Climber.Example.com')).toEqual({ handle: 'climber.example.com' });
		expect(normaliseActor(DID)).toEqual({ did: DID });
		expect(() => normaliseActor('not a handle')).toThrow(AtprotoError);
	});

	it('builds DID document URLs for plc and web DIDs', () => {
		expect(didDocumentUrl(DID)).toBe(`https://plc.directory/${DID}`);
		expect(didDocumentUrl('did:web:example.com%3A8443')).toBe(
			'https://example.com:8443/.well-known/did.json'
		);
	});

	it('reads the PDS and rejects non-https or mismatched documents', () => {
		expect(parseDidDocument(DID, didDoc)).toEqual({
			pds: 'https://pds.example.com',
			handles: ['climber.example.com']
		});
		expect(parseDidDocument('did:plc:bbbbbbbbbbbbbbbbbbbbbbbb', didDoc)).toBeNull();
		const http = {
			...didDoc,
			service: [{ ...didDoc.service[0], serviceEndpoint: 'http://pds.example.com' }]
		};
		expect(parseDidDocument(DID, http)).toBeNull();
	});

	it('resolves a handle via DNS and requires the handle to round-trip', async () => {
		const fetchImpl: FetchLike = async () => json(didDoc);
		const identity = await resolveIdentity('climber.example.com', {
			fetch: fetchImpl,
			resolveTxt: async () => [[`did=${DID}`]]
		});
		expect(identity).toEqual({
			did: DID,
			handle: 'climber.example.com',
			pds: 'https://pds.example.com'
		});
		await expect(
			resolveIdentity('someone-else.example.com', {
				fetch: fetchImpl,
				resolveTxt: async () => [[`did=${DID}`]]
			})
		).rejects.toThrow('does not match');
	});

	it('falls back to the well-known DID file when DNS has no record', async () => {
		const fetchImpl: FetchLike = async (url) =>
			url.endsWith('/.well-known/atproto-did') ? new Response(`${DID}\n`) : json(didDoc);
		const identity = await resolveIdentity('climber.example.com', {
			fetch: fetchImpl,
			resolveTxt: async () => {
				throw new Error('ENOTFOUND');
			}
		});
		expect(identity.did).toBe(DID);
	});
});

describe('listAllRecords', () => {
	const identity = { did: DID, handle: null, pds: 'https://pds.example.com' };

	it('follows cursors until the PDS stops returning one', async () => {
		const pages = [
			{ records: fixture.records.slice(0, 2), cursor: 'c1' },
			{ records: fixture.records.slice(2) }
		];
		const seen: string[] = [];
		const records = await listAllRecords(identity, 'org.bloknote.logbook.tick', {
			fetch: async (url) => {
				seen.push(new URL(url).searchParams.get('cursor') ?? '');
				return json(pages.shift());
			}
		});
		expect(records).toHaveLength(3);
		expect(seen).toEqual(['', 'c1']);
	});

	it('fails with a fixed message and no upstream text', async () => {
		const err = await listAllRecords(identity, 'org.bloknote.logbook.tick', {
			fetch: async () => json({ error: 'secret upstream detail' }, 500)
		}).catch((e: Error) => e);
		expect(err).toBeInstanceOf(AtprotoError);
		expect((err as Error).message).not.toContain('secret');
	});
});

describe('OSM tags', () => {
	it('prefers parseable scales and reads discipline, length, and bolts', () => {
		const info = parseOsmClimbingTags({
			name: 'R',
			'climbing:grade:uiaa': '7',
			'climbing:grade:french': '6b',
			'climbing:sport': 'yes',
			'climbing:length': '30',
			'climbing:bolts': '12'
		});
		expect(info.grade).toEqual({ scale: 'french', text: '6b' });
		expect(info.gearStyle).toBe('Sport');
		expect(info.heightM).toBe(30);
		expect(info.bolts).toBe(12);
	});

	it('reads every grade tag Bloknote reads, and never scores an unnamed scale', () => {
		const grade = (tag: string, text: string) => parseOsmClimbingTags({ [tag]: text }).grade;
		for (const tag of ['fb', 'font', 'fontainebleau']) {
			expect(grade(`climbing:grade:${tag}`, '6A')).toEqual({ scale: 'font', text: '6A' });
		}
		expect(grade('climbing:grade:vscale', 'V4')).toEqual({ scale: 'hueco', text: 'V4' });
		expect(grade('climbing:grade:yds', '5.9')).toEqual({ scale: 'yds_class', text: '5.9' });
		expect(grade('climbing:grade:french_british', '6a')?.scale).toBe('french');
		const plain = grade('climbing:grade', '7')!;
		expect(gradeFields(plain.text, plain)).toMatchObject({ gradeRaw: '7', gradeScore: null });
	});

	it('scores the boulder grade of a boulder that also has a French grade', () => {
		const tags = { 'climbing:grade:french': '6a', 'climbing:grade:fb': '6A' };
		const boulder = parseOsmClimbingTags({ ...tags, climbing: 'boulder' });
		expect(boulder.grade).toEqual({ scale: 'font', text: '6A' });
		expect(
			gradeFields(boulder.grade!.text, { scale: 'font', gearStyle: boulder.gearStyle })
		).toMatchObject({ gradeSystem: 'font', gradeScore: 3.12 });
		expect(parseOsmClimbingTags({ ...tags, 'climbing:sport': 'yes' }).grade?.scale).toBe('french');
	});

	it('reads lengths in metres or feet and ignores anything else', () => {
		expect(parseOsmLength('25')).toBe(25);
		expect(parseOsmLength('7,5 m')).toBe(7.5);
		expect(parseOsmLength('100 ft')).toBe(30.48);
		expect(parseOsmLength("80'")).toBe(24.38);
		for (const bad of ['12-20', 'long', '0', '', undefined]) expect(parseOsmLength(bad)).toBeNull();
	});

	it('treats an Overpass remark or a body without elements as a failed lookup', async () => {
		const refs = [{ type: 'node' as const, id: 1 }];
		for (const body of [{ elements: [], remark: 'runtime error: Query timed out' }, {}, null]) {
			await expect(lookupOsmRoutes(refs, { fetch: async () => json(body) })).rejects.toThrow(
				'Could not look up OpenStreetMap routes'
			);
		}
	});

	it('batches ids by element type', () => {
		expect(
			overpassQuery([
				{ type: 'node', id: 1 },
				{ type: 'node', id: 2 },
				{ type: 'way', id: 3 }
			])
		).toBe('[out:json][timeout:180];(node(id:1,2);way(id:3););out tags center;');
	});

	it('batches 1,000 elements per request and waits a minute between requests', async () => {
		const refs = Array.from({ length: 1001 }, (_, i) => ({ type: 'node' as const, id: i + 1 }));
		const waits: number[] = [];
		let requests = 0;
		await lookupOsmRoutes(refs, {
			fetch: async () => {
				requests++;
				return json({ elements: [] });
			},
			sleep: async (ms) => {
				waits.push(ms);
			}
		});
		expect(requests).toBe(2);
		expect(waits).toEqual([60_000]);
	});

	it('uses way centres as coordinates', () => {
		expect(osm.get('way/2002')).toMatchObject({ lat: -33.7, lon: 150.3, gearStyle: 'Trad' });
	});
});

describe('grades', () => {
	it('scores a grade only when the scale and parser agree', () => {
		expect(gradeFields('6a', { scale: 'french' })).toMatchObject({ gradeSystem: 'french' });
		expect(gradeFields('18', { scale: 'ewbank' })).toMatchObject({
			gradeSystem: 'ewbank',
			gradeScore: 18
		});
		expect(gradeFields('7', { scale: 'uiaa' })).toEqual({
			gradeRaw: '7',
			gradeScore: null,
			gradeBand: null,
			gradeSystem: 'unknown'
		});
	});

	it('scores French bare numbers and split grades', () => {
		expect(frenchScore('5')).toBe(frenchScore('5b'));
		expect(frenchScore('5+')).toBe(frenchScore('5c'));
		expect(frenchScore('5-')).toBe(frenchScore('5a'));
		const between = (text: string, low: string, high: string) => {
			expect(frenchScore(text)).toBeGreaterThan(frenchScore(low)!);
			expect(frenchScore(text)).toBeLessThan(frenchScore(high)!);
		};
		between('6a/6a+', '6a', '6a+');
		between('6a/+', '6a', '6a+');
		between('6a+/b', '6a+', '6b');
		between('6c+/7a', '6c+', '7a');
		between('5/6', '5c+', '6a');
		for (const bad of ['6', '7', '4a-7a', '6b/6a', 'V3', 'VII', '6a/']) {
			expect(frenchScore(bad)).toBeNull();
		}
		expect(gradeFields('5+', { scale: 'french' })).toMatchObject({
			gradeRaw: '5+',
			gradeSystem: 'french'
		});
	});

	it('leaves capital-letter free text unscored, because it may be a Font boulder', () => {
		expect(gradeFields('6A', { country: 'France' }).gradeScore).toBeNull();
		expect(gradeFields('7C+', {}).gradeScore).toBeNull();
		expect(gradeFields('6a', {}).gradeSystem).toBe('french');
	});

	it('never treats a bare number from an unknown scale as Ewbank outside Ewbank countries', () => {
		expect(gradeFields('7', { country: 'Germany' }).gradeScore).toBeNull();
		expect(gradeFields('21', { country: 'Australia' }).gradeScore).toBe(21);
		expect(gradeFields('6b+', { country: 'France' }).gradeSystem).toBe('french');
	});
});

describe('ticks', () => {
	it('maps outcomes and styles onto existing tick keys', () => {
		expect(tickTypeFor({ outcome: 'send' })).toBe('red point');
		expect(tickTypeFor({ outcome: 'send', sendStyle: 'pinkpoint' })).toBe('pink point');
		expect(tickTypeFor({ outcome: 'send', ascentInfo: ['toprope'] })).toBe('top rope');
		expect(tickTypeFor({ outcome: 'send', ascentInfo: ['solo'] })).toBe('solo');
		expect(tickTypeFor({ outcome: 'send', ascentInfo: ['second'] })).toBe('second');
		expect(tickTypeFor({ outcome: 'send', ascentInfo: ['aid'] })).toBe('aid');
		expect(tickTypeFor({ outcome: 'send', ascentInfo: ['solo', 'aid'] })).toBe('aid solo');
		expect(tickTypeFor({ outcome: 'attempt', attemptStyle: 'to top' })).toBe('hang dog');
		expect(tickTypeFor({ outcome: 'attempt', attemptStyle: 'bailed' })).toBe('retreat');
		expect(tickTypeFor({ outcome: 'attempt' })).toBe('attempt');
		expect(tickTypeFor({ outcome: 'attempt', attemptStyle: 'hangdog' })).toBe('attempt');
		expect(tickTypeFor({ outcome: 'something-new' })).toBeNull();
		expect(tickTypeFor({})).toBeNull();
	});

	it('keeps the written calendar day and rejects impossible dates', () => {
		expect(ascentDay('2026-05-02T23:30:00-10:00')).toBe('2026-05-02');
		expect(ascentDay('2025-02-29T00:00:00Z')).toBeNull();
		expect(ascentDay(undefined)).toBeNull();
	});

	it('moves an app timestamp to the local day but keeps date-only values', () => {
		const inZone = (timeZone: string) => (instant: Date) =>
			wallClock(timeZone, instant).toISOString().slice(0, 10);
		const brisbane = inZone('Australia/Brisbane');
		// 8 am on Saturday 2 May in Brisbane.
		expect(ascentDay('2026-05-01T22:00:00.000Z', brisbane)).toBe('2026-05-02');
		expect(ascentDay('2026-05-03T02:30:00.123Z', inZone('America/Denver'))).toBe('2026-05-02');
		for (const zone of ['Pacific/Kiritimati', 'America/Denver']) {
			expect(ascentDay('2026-05-02T12:00:00.000Z', inZone(zone))).toBe('2026-05-02');
			expect(ascentDay('2026-05-02T00:00:00.000Z', inZone(zone))).toBe('2026-05-02');
		}
		expect(ascentDay('2026-05-02', brisbane)).toBe('2026-05-02');
	});

	it('does not count an aided ascent as a free send', () => {
		const result = mapBloknoteTick(
			{ uri: 'at://x', value: { name: 'R', outcome: 'send', ascentInfo: ['aid'] } },
			osm
		);
		expect(result.ok && result.ascent).toMatchObject({ isSend: false, ascentGearStyle: 'Aid' });
	});

	it('maps an OSM-referenced send', () => {
		const result = mapBloknoteTick(fixture.records[0], osm);
		expect(result.ok).toBe(true);
		if (!result.ok) return;
		expect(result.ascent).toMatchObject({
			provider: 'bloknote',
			externalId: fixture.records[0].uri,
			ascentDate: '2026-05-02',
			tickType: 'onsight',
			isSend: true,
			route: {
				externalId: 'osm:node/1001',
				name: 'Synthetic Dièdre',
				gradeSystem: 'french',
				gearStyle: 'Sport',
				url: 'https://www.openstreetmap.org/node/1001',
				lat: 44.5,
				lon: 5.9
			}
		});
	});

	it('maps an unmapped route with a stable id and its location path', () => {
		const result = mapBloknoteTick(fixture.records[1], osm);
		expect(result.ok).toBe(true);
		if (!result.ok) return;
		expect(result.ascent.route).toMatchObject({
			name: 'Synthetic Arete',
			country: 'France',
			cragName: 'Synthetic Crag',
			cragPath: 'France > Hautes-Alpes > Synthetic Crag',
			gradeSystem: 'french'
		});
		expect(result.ascent.route.externalId).toBe(
			unmappedRouteId({
				name: 'synthetic  arete',
				grade: '6B+',
				locationHint: ['France', 'Hautes-Alpes', 'Synthetic Crag']
			})
		);
		expect(result.ascent).toMatchObject({ isAttempt: true, comment: 'Synthetic note' });
	});

	it('skips a subject tick whose OSM element was not returned', () => {
		expect(mapBloknoteTick(fixture.records[0], new Map())).toEqual({
			ok: false,
			reason: 'osm-missing'
		});
	});

	it('rejects records of another type and ticks with no route', () => {
		expect(mapBloknoteTick({ uri: 'at://x', value: { $type: 'app.bsky.feed.post' } }, osm)).toEqual(
			{ ok: false, reason: 'invalid' }
		);
		expect(mapBloknoteTick({ uri: 'at://x', value: { outcome: 'send' } }, osm)).toEqual({
			ok: false,
			reason: 'no-route'
		});
	});
});
