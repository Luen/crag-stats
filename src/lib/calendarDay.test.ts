import { describe, expect, it } from 'vitest';
import { calendarDay, wallClock } from './calendarDay';
import { buildPartnerStats } from './partnerStats';
import { buildSessionsPerWeek } from './sessionsPerWeek';
import { buildWeekdayStats, validWeekdayDay } from './weekdayStats';
import { weatherAscentDay } from './weatherKeys';

it('rejects placeholders, impossible dates and unknown year; accepts real leap days and timestamp dates', () => {
	for (const bad of [
		null,
		undefined,
		'',
		'2018-00-00',
		'2024-02-31',
		'2025-02-29',
		'2024-13-01',
		'0000-01-01'
	])
		expect(calendarDay(bad)).toBeNull();
	expect(calendarDay('2024-02-29')).toBe('2024-02-29');
	expect(calendarDay('2024-01-01T23:00:00-12:00')).toBe('2024-01-01');
});
it('uses the same session-day set for Partners, Weekday, weekly sessions and weather', () => {
	const dates = [
		'2018-00-00',
		'2024-02-31',
		'2025-02-29',
		'2024-02-29',
		'2024-02-29T12:00:00Z',
		'2024-03-01'
	];
	expect(
		buildPartnerStats(dates.map((ascentDate) => ({ ascentDate, partners: 'Pat' })))[0]?.sessions
	).toBe(2);
	expect(
		buildWeekdayStats(
			dates.map((date) => ({ date })),
			'2024-03-01'
		).allTime.all.totalSessions
	).toBe(2);
	expect(
		Object.values(buildSessionsPerWeek(dates).byYear)
			.flat()
			.reduce((n, w) => n + w.sessions, 0)
	).toBe(2);
	expect(dates.map(validWeekdayDay)).toEqual(dates.map(calendarDay));
	expect(dates.map(weatherAscentDay)).toEqual(dates.map(calendarDay));
});

it('keeps valid four-digit early years safe in weekly session arithmetic', () => {
	expect(calendarDay('0099-01-02')).toBe('0099-01-02');
	const stats = buildSessionsPerWeek(['0099-01-02']);
	expect(stats.byYear['0099']?.reduce((n, w) => n + w.sessions, 0)).toBe(1);
	expect(stats.byYear['0099']?.some((w) => w.week === 1 && w.sessions === 1)).toBe(true);
});

describe('wallClock', () => {
	const day = (zone: string, instant: string) =>
		wallClock(zone, new Date(instant)).toISOString().slice(0, 19);

	it('carries local time in UTC fields, ahead of and behind UTC', () => {
		expect(day('Australia/Brisbane', '2026-12-31T20:54:00Z')).toBe('2027-01-01T06:54:00');
		expect(day('Pacific/Kiritimati', '2026-12-31T10:00:00Z')).toBe('2027-01-01T00:00:00');
		expect(day('America/Los_Angeles', '2027-01-01T05:00:00Z')).toBe('2026-12-31T21:00:00');
	});

	it('follows daylight saving on both sides of a change', () => {
		expect(day('America/New_York', '2026-03-08T06:59:59Z')).toBe('2026-03-08T01:59:59');
		expect(day('America/New_York', '2026-03-08T07:00:00Z')).toBe('2026-03-08T03:00:00');
	});

	it('falls back to UTC for an invalid zone', () => {
		expect(day('Not/AZone', '2026-11-05T22:00:00Z')).toBe('2026-11-05T22:00:00');
	});
});
