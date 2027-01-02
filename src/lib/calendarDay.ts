/** A logged calendar date in UTC; timestamps retain their written date, never a zone conversion. */
export function calendarDay(raw: string | null | undefined): string | null {
	const day = (raw ?? '').trim().slice(0, 10);
	if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || day.startsWith('0000-')) return null;
	const date = new Date(`${day}T12:00:00Z`);
	return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === day ? day : null;
}

/**
 * Local time in `timeZone`, carried in the returned Date's UTC fields so calendar arithmetic
 * stays in UTC. It is not the real instant: use it only against written calendar dates.
 */
export function wallClock(timeZone: string, now: Date = new Date()): Date {
	const options: Intl.DateTimeFormatOptions = {
		year: 'numeric',
		month: 'numeric',
		day: 'numeric',
		hour: 'numeric',
		minute: 'numeric',
		second: 'numeric',
		hourCycle: 'h23'
	};
	let format: Intl.DateTimeFormat;
	try {
		format = new Intl.DateTimeFormat('en-US', { ...options, timeZone });
	} catch {
		// Bad TZ value: fall back like the date formatters in `dates.ts`.
		format = new Intl.DateTimeFormat('en-US', { ...options, timeZone: 'UTC' });
	}
	const part: Record<string, number> = {};
	for (const { type, value } of format.formatToParts(now)) part[type] = Number(value);
	return new Date(
		Date.UTC(part.year, part.month - 1, part.day, part.hour, part.minute, part.second)
	);
}
