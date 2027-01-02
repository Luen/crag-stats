/**
 * Intensity-weighted training load (see docs/guide/training-load.md).
 *
 * Each ascent scores `10 × intensity × style factor`, where intensity compares the grade with
 * your hardest send of the trailing year (same discipline): an ascent at your max is 1.0, and
 * every 2 Ewbank grades (1 V-grade for boulders) below it halves the value. Daily loads feed
 * 7-day (acute) and 28-day (chronic) exponentially weighted averages; their ratio (ACWR)
 * flags ramps that tend to precede finger and shoulder injuries.
 */
import { usesVScale } from '#lib/grades';
import type { LoadStatus, TrainingLoadView } from '#lib/types/trainingLoad';
import { buildTrainingLoad, type DashboardExtraRow } from './dashboardExtras';
import { isUngradedRoute } from './projects';
import { localToday } from './today';

const DAY_MS = 86_400_000;
/** Enough history for EWMA warm-up plus 26 displayed weeks on /training-load. */
const WARMUP_DAYS = 210;

/** Grade steps per halving of intensity. */
const STEP = { route: 2, boulder: 1 } as const;

type Kind = keyof typeof STEP;

function kindOf(row: DashboardExtraRow): Kind {
	// Scores on the V-scale compare on V-grades, whatever the style (#72).
	return usesVScale(row.gradeSystem, row.gearStyle) ? 'boulder' : 'route';
}

function scoreOf(row: DashboardExtraRow): number | null {
	const s = row.effectiveGradeScore ?? row.gradeScore;
	return s != null && Number.isFinite(s) ? s : null;
}

/**
 * Attempts that load like climbing at your 12-month max: ungraded lines, or routes theCrag
 * marks Project (#77). Your own grade on the tick always wins over the assumption.
 */
/** Read personal-grade evidence without mistaking an effective route fallback for an override. */
export function hasPersonalAscentGrade(rawJson: string | null | undefined): boolean {
	if (!rawJson) return false;
	try {
		const raw = JSON.parse(rawJson);
		if (!raw || typeof raw !== 'object') return false;
		const grade = raw.route ? raw.grade : raw['Ascent Grade'];
		if (typeof grade === 'string' && grade.trim()) return true;
		return (
			Array.isArray(raw.pitch) &&
			raw.pitch.some(
				(pitch: {
					grade?: unknown;
					gradeAtom?: { grade?: unknown };
					tick?: { name?: string; label?: string };
				}) =>
					Boolean(pitch.tick?.name || pitch.tick?.label) &&
					Boolean(pitch.grade || pitch.gradeAtom?.grade)
			)
		);
	} catch {
		return false;
	}
}

export function isUngradedWork(row: DashboardExtraRow): boolean {
	if (row.isSend) return false;
	if (row.routeIsProject === 1) return !row.hasPersonalGrade;
	const own = row.effectiveGradeScore;
	if (own != null && Number.isFinite(own)) return false;
	if (scoreOf(row) != null) return false;
	// A written grade we can't score is still a grade: an attempt on UIAA 4 is not limit work.
	return !row.gradeText?.trim() || isUngradedRoute(null, row.gradeText);
}

function dayOf(iso: string | null | undefined): string | null {
	const d = (iso ?? '').slice(0, 10);
	return /^\d{4}-\d{2}-\d{2}$/.test(d) && !d.includes('-00') ? d : null;
}

function addDays(day: string, n: number): string {
	return new Date(Date.parse(`${day}T00:00:00Z`) + n * DAY_MS).toISOString().slice(0, 10);
}

/** Intensity of one ascent relative to the reference max (1.0 = at your max). */
export function ascentIntensity(score: number | null, ref: number | null, kind: Kind): number {
	if (score == null || ref == null) return 0.3; // ungraded / no baseline: light, not zero
	const v = 2 ** ((score - ref) / STEP[kind]);
	return Math.min(1.5, Math.max(0.05, v));
}

/** Attempts and top-roping still load you, a bit less than a lead send. */
export function styleFactor(row: DashboardExtraRow): number {
	let f = row.isSend ? 1 : 0.8;
	if (/top/i.test(row.gearStyle ?? '') || /second|top/i.test(row.tickType ?? '')) f *= 0.8;
	return f;
}

export function loadStatus(ratio: number | null, acute: number): LoadStatus {
	if (ratio == null) return acute > 0 ? 'building' : 'idle';
	if (acute < 0.05) return 'idle';
	if (ratio < 0.8) return 'detraining';
	if (ratio <= 1.3) return 'optimal';
	if (ratio <= 1.5) return 'building';
	return 'spike';
}

export function buildTrainingLoadView(
	rows: DashboardExtraRow[],
	todayIso = localToday()
): TrainingLoadView {
	const today = todayIso.slice(0, 10);
	const windows = buildTrainingLoad(rows, today);
	const yearAgo = addDays(today, -365);
	const start28 = addDays(today, -27);

	// Reference: hardest send per discipline in the trailing 365 days.
	const ref: Record<Kind, number | null> = { route: null, boulder: null };
	for (const row of rows) {
		const day = dayOf(row.ascentDate);
		const score = scoreOf(row);
		if (!day || day > today || day < yearAgo || !row.isSend || score == null) continue;
		const k = kindOf(row);
		if (ref[k] == null || score > ref[k]!) ref[k] = score;
	}

	// Daily load over the warm-up window, plus near-limit counts for the last 28 days.
	const daily = new Map<string, number>();
	const start = addDays(today, -WARMUP_DAYS);
	let graded28 = 0;
	let limit28 = 0;
	let limitSends28 = 0;
	for (const row of rows) {
		const day = dayOf(row.ascentDate);
		if (!day || day > today || day < start) continue;
		const k = kindOf(row);
		// At-max work (ungraded or theCrag Project flag) uses your year max; sends stay graded.
		const score = isUngradedWork(row) ? ref[k] : scoreOf(row);
		const load = 10 * ascentIntensity(score, ref[k], k) * styleFactor(row);
		daily.set(day, (daily.get(day) ?? 0) + load);
		if (day >= start28 && score != null && ref[k] != null) {
			graded28 += 1;
			const near = score >= ref[k]! - STEP[k];
			if (near) limit28 += 1;
			if (near && row.isSend) limitSends28 += 1;
		}
	}

	// Exponentially weighted averages (span 7 / 28 days).
	const aA = 2 / (7 + 1);
	const aC = 2 / (28 + 1);
	let acute = 0;
	let chronic = 0;
	const weekly: { end: string; load: number }[] = [];
	let week = 0;
	for (let i = WARMUP_DAYS; i >= 0; i--) {
		const day = addDays(today, -i);
		const l = daily.get(day) ?? 0;
		acute = aA * l + (1 - aA) * acute;
		chronic = aC * l + (1 - aC) * chronic;
		week += l;
		// Close a week every 7 days counting back from today.
		if (i % 7 === 0) {
			// Keep 26 weeks for /training-load; the dashboard card shows the newest 12.
			if (i < 182) weekly.push({ end: day, load: Math.round(week) });
			week = 0;
		}
	}

	const daily28: { day: string; load: number }[] = [];
	for (let i = 27; i >= 0; i--) {
		const day = addDays(today, -i);
		daily28.push({ day, load: Math.round((daily.get(day) ?? 0) * 10) / 10 });
	}

	const ratio = chronic >= 0.25 ? Math.round((acute / chronic) * 100) / 100 : null;
	return {
		...windows,
		acute: Math.round(acute * 10) / 10,
		chronic: Math.round(chronic * 10) / 10,
		ratio,
		status: loadStatus(ratio, acute),
		refRoute: ref.route,
		refBoulder: ref.boulder,
		limitSends28,
		limitShare28: graded28 ? Math.round((limit28 / graded28) * 100) : 0,
		weekly,
		daily28
	};
}
