import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
vi.mock('./auth', () => ({ authScope: () => 'settings', isAuthEnabled: () => false }));
import { DEFAULT_DISPLAY_SYSTEMS } from '#lib/grades';
import { getDashboardStats, listLogbook } from './analytics';
import { createGoal } from './goals';
import { upsertAscents } from './ingest';
import { listActiveProjects, refreshProjects } from './projects';
import { parseTheCragCsv } from './providers/thecrag/csv';
import { listSuggestedGradeGoals } from './suggestedGoals';
import { wipeAllData } from './wipe';

const sample = parseTheCragCsv(readFileSync('samples/thecrag-logbook-sample.csv'))[0];

function tick(id: string, date: string, score = 20, send = true, routeId = id) {
	return {
		...sample,
		externalId: id,
		route: {
			...sample.route,
			externalId: routeId,
			name: `Synthetic ${routeId}`,
			gearStyle: 'Sport',
			gradeScore: score,
			cragName: 'Synthetic crag'
		},
		ascentDate: date,
		tickType: send ? 'Red point' : 'Attempt',
		isSend: send,
		isAttempt: !send,
		effectiveGradeScore: score
	};
}

function at(timeZone: string, instant: string) {
	vi.stubEnv('TZ', timeZone);
	vi.setSystemTime(new Date(instant));
}

beforeEach(() => {
	vi.useFakeTimers({ toFake: ['Date'] });
	wipeAllData();
});
afterEach(() => {
	vi.useRealTimers();
	vi.unstubAllEnvs();
});

/** Same instant-to-day gap in each direction: ahead of UTC, far ahead, and behind. */
const zones = [
	['Australia/Brisbane', '2026-11-05T22:00:00Z', '2026-11-06', '2026-11-07'],
	['Pacific/Kiritimati', '2026-11-05T11:00:00Z', '2026-11-06', '2026-11-07'],
	['America/Los_Angeles', '2026-11-07T05:00:00Z', '2026-11-06', '2026-11-07']
] as const;

describe.each(zones)('today in %s at %s', (zone, instant, today, tomorrow) => {
	beforeEach(() => at(zone, instant));

	it('counts a goal send logged today, but not one dated tomorrow', () => {
		upsertAscents([tick('tomorrow', tomorrow, 24)]);
		const create = () =>
			createGoal({ kind: 'grade', title: 'Goal', targetGradeScore: 24, gradeScale: 'route' });
		expect(create().completed).toBe(false);
		upsertAscents([tick('today', today, 24)]);
		expect(create().completed).toBe(true);
	});

	it('starts the day streak and recent windows from the local day', () => {
		upsertAscents([tick('today', today), tick('tomorrow', tomorrow)]);
		const stats = getDashboardStats(DEFAULT_DISPLAY_SYSTEMS);
		expect(stats.streaks.currentDays).toBe(1);
		expect(stats.weekday.last12Weeks.all.totalAscents).toBe(1);
		expect(stats.trainingLoad.last7.ascents).toBe(1);
	});

	it('shows a project sent today as recently sent', () => {
		upsertAscents([
			tick('try-1', '2026-11-01', 24, false, 'project'),
			tick('try-2', '2026-11-02', 24, false, 'project'),
			tick('send', today, 24, true, 'project')
		]);
		refreshProjects();
		expect(listActiveProjects().recentlySent.map((p) => p.routeName)).toEqual([
			'Synthetic project'
		]);
	});
});

describe('New Year', () => {
	it.each([
		['Australia/Brisbane', '2026-12-31T20:54:00Z', 2027, '2027-01-01', '2026-12-31'],
		['America/Los_Angeles', '2027-01-01T05:00:00Z', 2026, '2026-12-31', '2027-01-01']
	] as const)('uses the local year in %s', (zone, instant, year, inYear, outside) => {
		at(zone, instant);
		upsertAscents([tick('in', inYear, 21), tick('out', outside, 22)]);
		const goal = createGoal({
			kind: 'grade',
			title: 'Year',
			targetGradeScore: 21,
			gradeScale: 'route'
		});
		expect(goal.year).toBe(year);
		expect(goal.completed).toBe(true);
		expect(listSuggestedGradeGoals()[0].year).toBe(year);
		expect(listLogbook({ season: 'ytd' }).rows.map((r) => r.ascentDate)).toEqual([inYear]);
	});
});
