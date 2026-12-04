import { describe, expect, it, vi } from 'vitest';
import {
	parseRouteBeta,
	parseRouteInfoFields,
	parseRoutePayload,
	parseRetryAfter,
	readRouteResponse,
	RouteHistoryBlockedError
} from './routeHistoryApi';
import { openRouteHistoryClient } from './routeHistoryApi';

const session = vi.hoisted(() => ({ get: vi.fn(), close: vi.fn(async () => {}) }));
vi.mock('impers', () => ({
	Session: class {
		get = session.get;
		close = session.close;
	}
}));

it('requests only identified area IDs with location fields using the existing session and header credential', async () => {
	session.get.mockResolvedValue({
		status: 200,
		text: JSON.stringify({ data: [{ id: 200, type: 'area', geometry: [150, -30] }] })
	});
	const client = await openRouteHistoryClient('synthetic-header-key');
	try {
		expect(await client.fetchAreas!(['200', '200', '../invalid'])).toMatchObject([
			{ id: '200', rawJson: expect.stringContaining('geometry') }
		]);
		const [url, options] = session.get.mock.calls.at(-1)!;
		const request = new URL(url);
		expect(request.pathname).toBe('/api/area/ids');
		expect(request.searchParams.get('id')).toBe('200');
		expect(request.searchParams.get('show')).toBe('info,location');
		expect(request.searchParams.has('key')).toBe(false);
		expect(options.headers['X-CData-Key']).toBe('key=synthetic-header-key');
		session.get.mockResolvedValue({ status: 403, text: 'denied' });
		await expect(client.fetchAreas!(['200'])).rejects.toBeInstanceOf(RouteHistoryBlockedError);
	} finally {
		await client.close();
	}
	expect(session.close).toHaveBeenCalled();
});

const ok = (body: unknown) => ({ status: 200, text: JSON.stringify(body) });

describe('readRouteResponse', () => {
	it('reads routes and their history', () => {
		const routes = readRouteResponse(
			ok({
				data: [
					{ id: 1, name: 'A', history: [{ id: 7, type: 'First Ascent', climbers: '@x' }] },
					{ id: 2, name: 'B' }
				]
			})
		);
		expect(routes.map((r) => [r.id, r.history.length])).toEqual([
			['1', 1],
			['2', 0]
		]);
	});

	it('treats throttling, Cloudflare pages and HTML-as-200 as a block (no retry)', () => {
		const blocked = (res: { status: number; text: string; headers?: unknown }) => {
			try {
				readRouteResponse(res);
			} catch (e) {
				return e instanceof RouteHistoryBlockedError ? e : null;
			}
			return null;
		};
		expect(
			blocked({ status: 429, text: '', headers: { 'retry-after': '120' } })?.retryAfterSeconds
		).toBe(120);
		expect(blocked({ status: 403, text: '<h1>Sorry, you have been blocked</h1>' })).not.toBeNull();
		// Bare 403 without the usual copy still takes the long block backoff.
		expect(blocked({ status: 403, text: 'forbidden' })).not.toBeNull();
		expect(blocked({ status: 503, text: 'Just a moment...' })).not.toBeNull();
		expect(blocked({ status: 502, text: '<html>cloudflare</html>' })).not.toBeNull();
		expect(
			blocked({ status: 200, text: '<!DOCTYPE html><title>Just a moment</title>' })
		).not.toBeNull();
	});

	it('reports HTTP errors without exposing the upstream response body', () => {
		const apiKey = 'synthetic-secret';
		const text = JSON.stringify({
			apiKey,
			args: 'id=123,456',
			error: `Rejected ${apiKey}`,
			errorLabel: 'invalid-api-key'
		});
		expect(() => readRouteResponse({ status: 400, text }, apiKey)).toThrow(
			/^theCrag route API 400 \(invalid-api-key\): theCrag rejected the API key\./
		);
		expect(() => readRouteResponse({ status: 400, text }, apiKey)).not.toThrow(apiKey);
		expect(() => readRouteResponse({ status: 500, text: 'oops' })).toThrow(
			/^theCrag route API 500$/
		);
	});

	it.each([
		[400, 'insufficient-api-permissions', 'denied route or area API access'],
		[403, 'insufficient-api-permissions', 'denied route or area API access'],
		[400, 'api-quota-exceeded', 'limited route API usage']
	])(
		'reports the reason for a JSON HTTP %s refusal and honours Retry-After',
		(status, label, advice) => {
			const apiKey = 'synthetic-secret';
			const response = {
				status,
				headers: { 'retry-after': '120' },
				text: JSON.stringify({
					apiKey,
					errorLabel: label,
					error: `Private upstream response mentioning Cloudflare and ${apiKey}`
				})
			};
			expect.assertions(4);
			try {
				readRouteResponse(response, apiKey);
			} catch (error) {
				expect(error).toBeInstanceOf(RouteHistoryBlockedError);
				expect(error).toMatchObject({ retryAfterSeconds: 120 });
				expect(String(error)).toContain(`(${label}): theCrag ${advice}`);
				expect(String(error)).not.toMatch(/synthetic-secret|Private upstream/);
			}
		}
	);

	it('filters errors in successful HTTP responses, including labels that echo the key', () => {
		const apiKey = 'synthetic-secret';
		expect(() => readRouteResponse(ok({ error: apiKey, errorLabel: apiKey }), apiKey)).toThrow(
			/^theCrag route API error$/
		);
	});
});

describe('parseRoutePayload route info', () => {
	it('parses flags, quality, popularity, seasonality, beta, ancestors, and pitches', () => {
		const routes = parseRoutePayload({
			data: [
				{
					id: 42,
					name: 'Test Line',
					urlAncestorStub: 'australia/queensland',
					flags: ['Project', 'IsSport'],
					qualityScore: 87.5,
					ascentCount: 120,
					popularity: 65,
					relativePopularity: 12.3,
					seasonality: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
					beta: {
						description: 'A fine line.',
						accessIssues: 'Closed when wet.',
						comment: 'private note must not appear'
					},
					ancestors: [{ id: 1, name: 'World' }],
					pitches: [{ number: 1, grade: '20' }],
					history: []
				}
			]
		});
		expect(routes).toHaveLength(1);
		const info = routes[0].info!;
		expect(info.isProject).toBe(1);
		expect(info.qualityScore).toBe(87.5);
		expect(info.ascentCount).toBe(120);
		expect(info.popularity).toBe(65);
		expect(info.relativePopularity).toBe(12.3);
		expect(JSON.parse(info.seasonalityJson!)).toHaveLength(12);
		expect(JSON.parse(info.flagsJson!)).toEqual(['Project', 'IsSport']);
		const beta = JSON.parse(info.betaJson!);
		expect(beta.description).toBe('A fine line.');
		expect(beta.accessIssues).toBe('Closed when wet.');
		expect(beta.comment).toBeUndefined();
		expect(beta.attributionUrl).toContain('/route/42');
		expect(JSON.parse(info.ancestorsJson!)).toEqual([{ id: 1, name: 'World' }]);
		expect(JSON.parse(info.pitchesJson!)).toEqual([{ number: 1, grade: '20' }]);
		const raw = JSON.parse(routes[0].rawJson!);
		expect(raw.id).toBe(42);
		expect(raw.beta.comment).toBe('private note must not appear');
		expect(raw.history).toEqual([]);
	});

	it('marks non-project when flags omit Project', () => {
		const info = parseRouteInfoFields({ flags: ['IsTrad'], id: '9' }, '9');
		expect(info?.isProject).toBe(0);
	});

	it('ignores invalid seasonality', () => {
		const info = parseRouteInfoFields({ seasonality: [1, 2, 3], id: '1' }, '1');
		expect(info?.seasonalityJson).toBeUndefined();
	});
});

describe('parseRouteBeta', () => {
	it('stores string beta with attribution only', () => {
		const json = parseRouteBeta('Short public text.', '99', 'australia/test');
		const o = JSON.parse(json!);
		expect(o.description).toBe('Short public text.');
		expect(o.attributionUrl).toMatch(/route\/99$/);
	});
});

describe('parseRetryAfter', () => {
	it('accepts seconds or an HTTP date', () => {
		expect(parseRetryAfter('30')).toBe(30);
		const now = Date.parse('2026-01-01T00:00:00Z');
		expect(parseRetryAfter('Thu, 01 Jan 2026 00:10:00 GMT', now)).toBe(600);
		expect(parseRetryAfter(null)).toBeNull();
		expect(parseRetryAfter('soon')).toBeNull();
	});
});

describe('explicitly cleared route info (#128)', () => {
	it('distinguishes nulls from omitted fields', () => {
		expect(parseRouteInfoFields({}, '1')).toBeUndefined();
		expect(
			parseRouteInfoFields(
				{
					beta: null,
					qualityScore: null,
					ascentCount: null,
					popularity: null,
					relativePopularity: null,
					seasonality: null,
					ancestors: null,
					pitches: null,
					flags: null
				},
				'1'
			)
		).toEqual({
			betaJson: null,
			qualityScore: null,
			ascentCount: null,
			popularity: null,
			relativePopularity: null,
			seasonalityJson: null,
			ancestorsJson: null,
			pitchesJson: null,
			flagsJson: null,
			isProject: null
		});
	});
});
