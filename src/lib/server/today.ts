import { wallClock } from '#lib/calendarDay';
import { env } from './env';

/**
 * Current local time in the display time zone (`TZ`), carried in the Date's UTC fields.
 * Ascent dates are written local days, so compare them with this and never with the UTC clock.
 */
export function localNow(now: Date = new Date()): Date {
	return wallClock(
		env('TZ').trim() || Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC',
		now
	);
}

/** Current local calendar day (`YYYY-MM-DD`) in the display time zone. */
export function localToday(now?: Date): string {
	return localNow(now).toISOString().slice(0, 10);
}
