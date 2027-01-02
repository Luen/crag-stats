import { calendarDay } from '#lib/calendarDay';
import { asc, eq, sql } from 'drizzle-orm';
import { projectPublicBetaFromJson, type ProjectPublicBeta } from '#lib/routeBeta';
import { theCragBestLink, theCragRouteUrl } from '#lib/thecragUrls';
import { isTickCountedInProjectsAndGoals } from '#lib/tickSettings';
import { getTickTypeSettings } from './appSettings';
import { db, ensureSchema } from './db';
import { ascents, projects, routes } from './db/schema';
import { isLikelyIndoorRoute } from './venue';
import { getProjectOverrides, projectDecision, type ProjectDecision } from './projectOverrides';
import { localNow } from './today';

export { isLikelyIndoorRoute };

function nowIso() {
	return new Date().toISOString();
}

export type ProjectClassification = 'open' | 'sent' | 'none';

/** Open projects need two days; completed projects also allow a same-day fight. */
export function classifyRouteProject(
	input: Pick<
		RouteAscentStats,
		'sendCount' | 'sessionCount' | 'sessionsThroughSend' | 'triesBeforeSend'
	>
): ProjectClassification {
	if (input.sendCount > 0) {
		return input.triesBeforeSend >= 1 &&
			(input.sessionsThroughSend >= 2 || input.triesBeforeSend >= 2)
			? 'sent'
			: 'none';
	}
	return input.sessionCount >= 2 ? 'open' : 'none';
}

function parseAscentDay(raw: string | null | undefined): number | null {
	if (!raw) return null;
	const s = String(raw).trim();
	if (!s) return null;
	const parsed = Date.parse(s.length <= 10 ? `${s.slice(0, 10)}T12:00:00Z` : s);
	return Number.isNaN(parsed) ? null : parsed;
}

/** Past six calendar months from local today (`localNow()`), clamped at month ends. Optional days override for callers. */
export function isRecentlySent(
	sentAt: string | null | undefined,
	now: Date = localNow(),
	windowDays?: number
): boolean {
	const raw = sentAt?.trim();
	let parsed: number | null;
	let reference = now.getTime();
	if (raw?.length === 10) {
		const day = calendarDay(raw);
		if (!day) return false;
		parsed = Date.parse(`${day}T00:00:00Z`);
		reference = new Date(reference).setUTCHours(0, 0, 0, 0);
	} else {
		parsed = parseAscentDay(raw);
	}
	if (parsed == null) return false;
	const delta = reference - parsed;
	if (delta < 0) return false;
	if (windowDays != null) return delta <= windowDays * 24 * 60 * 60 * 1000;
	const cutoff = new Date(reference);
	const day = cutoff.getUTCDate();
	cutoff.setUTCDate(1);
	cutoff.setUTCMonth(cutoff.getUTCMonth() - 6);
	const lastDay = new Date(
		Date.UTC(cutoff.getUTCFullYear(), cutoff.getUTCMonth() + 1, 0)
	).getUTCDate();
	cutoff.setUTCDate(Math.min(day, lastDay));
	return parsed >= cutoff.getTime();
}

/** Drop open projects with no touch in this window (default 365 days). */
export const PROJECT_STALE_DAYS = 365;

export function isTouchedWithin(
	lastAttemptAt: string | null | undefined,
	now: Date = localNow(),
	windowDays = PROJECT_STALE_DAYS
): boolean {
	const parsed = parseAscentDay(lastAttemptAt);
	if (parsed == null) return false;
	const delta = now.getTime() - parsed;
	if (delta < 0) return true;
	return delta <= windowDays * 24 * 60 * 60 * 1000;
}

/** Tries from one non-send ascent row: prefer numberAttempts when > 0, else 1. */
export function triesFromAscent(
	numberAttempts: number | null | undefined,
	isSend: boolean
): number {
	if (isSend) return 0;
	const n = Number(numberAttempts);
	return Number.isFinite(n) && n > 0 ? n : 1;
}

export type RouteAscentStats = {
	nonSendCount: number;
	sendCount: number;
	tryCount: number;
	sessionCount: number;
	firstAttemptAt: string | null;
	lastAttemptAt: string | null;
	sentAt: string | null;
	hadAttemptsBeforeSend: boolean;
	sessionsThroughSend: number;
	triesBeforeSend: number;
};

type ProjectAscent = {
	ascentId?: number;
	ascentDate: string | null;
	isSend: boolean;
	isAttempt: boolean;
	numberAttempts: number | null;
};

/** Date-only records cannot establish within-day ordering; timestamp clocks default to UTC. */
function ascentTime(raw: string | null): number | null {
	const value = raw?.trim();
	if (!value || !/^\d{4}-\d{2}-\d{2}[Tt ]\d{2}:\d{2}/.test(value)) return null;
	const zoned = /[zZ]$|[+-]\d{2}:?\d{2}$/.test(value) ? value : `${value}Z`;
	const time = Date.parse(zoned);
	return Number.isFinite(time) ? time : null;
}

/** Known timestamps establish chronology; date-only candidates use written days and stored order. */
function firstSendInOrder(rows: ProjectAscent[]): ProjectAscent | null {
	let timed: ProjectAscent | null = null;
	let earliestTime = Infinity;
	for (const row of rows) {
		const time = ascentTime(row.ascentDate);
		if (time == null) continue;
		if (
			time < earliestTime ||
			(time === earliestTime &&
				row.ascentId != null &&
				timed?.ascentId != null &&
				row.ascentId < timed.ascentId)
		) {
			timed = row;
			earliestTime = time;
		}
	}
	let first: ProjectAscent | null = null;
	for (const row of rows) {
		if (ascentTime(row.ascentDate) != null && row !== timed) continue;
		const day = calendarDay(row.ascentDate)!;
		const firstDay = first ? calendarDay(first.ascentDate)! : null;
		if (
			!first ||
			day < firstDay! ||
			(day === firstDay &&
				row.ascentId != null &&
				first.ascentId != null &&
				row.ascentId < first.ascentId)
		)
			first = row;
	}
	return first;
}

export function summarizeRouteAscents(rows: ProjectAscent[]): RouteAscentStats {
	let nonSendCount = 0;
	let sendCount = 0;
	let tryCount = 0;
	const dates = new Set<string>();
	let firstAttemptAt: string | null = null;
	let lastAttemptAt: string | null = null;
	const datedSends: ProjectAscent[] = [];

	for (const row of rows) {
		const day = calendarDay(row.ascentDate);
		const date = day ? row.ascentDate!.trim() : null;
		if (date) {
			dates.add(date.slice(0, 10));
			if (!firstAttemptAt || date < firstAttemptAt) firstAttemptAt = date;
			if (!lastAttemptAt || date > lastAttemptAt) lastAttemptAt = date;
		}

		if (row.isSend) {
			sendCount += 1;
			if (day) datedSends.push(row);
		} else {
			nonSendCount += 1;
			tryCount += triesFromAscent(row.numberAttempts, false);
			// Hangdog / working flagged via isAttempt still count as non-sends above.
			void row.isAttempt;
		}
	}

	const firstSend = firstSendInOrder(datedSends);
	const sentAt = firstSend?.ascentDate?.trim() ?? null;
	const sendDay = calendarDay(sentAt);
	const daysThroughSend = new Set<string>();
	let triesBeforeSend = 0;
	const firstSendTime = ascentTime(sentAt);
	for (const row of rows) {
		const day = calendarDay(row.ascentDate);
		if (!day || !sendDay) continue;
		if (!row.isSend) {
			const time = ascentTime(row.ascentDate);
			if (time != null && firstSendTime != null) {
				if (time > firstSendTime) continue;
			} else if (day > sendDay) continue;
			daysThroughSend.add(day);
			triesBeforeSend += triesFromAscent(row.numberAttempts, false);
		}
	}
	if (sendDay) daysThroughSend.add(sendDay);
	// numberAttempts on the earliest send includes the successful try.
	const n = Number(firstSend?.numberAttempts);
	const sendTries = Number.isFinite(n) && n > 1 ? n - 1 : 0;
	// Separate rows may already describe those same tries; don't double-count them.
	triesBeforeSend = Math.max(triesBeforeSend, sendTries);
	const hadAttemptsBeforeSend = triesBeforeSend > 0;

	return {
		nonSendCount,
		sendCount,
		tryCount: Math.max(tryCount, triesBeforeSend),
		sessionCount: dates.size,
		firstAttemptAt,
		lastAttemptAt,
		sentAt,
		hadAttemptsBeforeSend,
		sessionsThroughSend: daysThroughSend.size,
		triesBeforeSend
	};
}

/**
 * Auto-detect projects from theCrag logbook (RoxClimbs-style).
 * Open projects require two calendar days. Same-day sends need two failed tries.
 * Open projects untouched for a year are dropped.
 */
export function refreshProjects(now: Date = localNow()) {
	ensureSchema();
	const overrides = getProjectOverrides();
	const tickSettings = getTickTypeSettings();

	const ascentRows = db
		.select({
			ascentId: ascents.id,
			routeId: ascents.routeId,
			ascentDate: ascents.ascentDate,
			tickType: ascents.tickType,
			isSend: ascents.isSend,
			isAttempt: ascents.isAttempt,
			numberAttempts: ascents.numberAttempts
		})
		.from(ascents)
		.all()
		.filter((r) => isTickCountedInProjectsAndGoals(r.tickType, tickSettings));

	const routeMeta = new Map(
		db
			.select({
				id: routes.id,
				provider: routes.provider,
				externalId: routes.externalId,
				gearStyle: routes.gearStyle,
				name: routes.name,
				cragName: routes.cragName,
				tagsJson: routes.tagsJson
			})
			.from(routes)
			.all()
			.map((r) => [r.id, r] as const)
	);

	const byRoute = new Map<number, typeof ascentRows>();
	for (const row of ascentRows) {
		const list = byRoute.get(row.routeId);
		if (list) list.push(row);
		else byRoute.set(row.routeId, [row]);
	}

	const updatedAt = nowIso();
	const keepIds = new Set<number>();

	for (const [routeId, rows] of byRoute) {
		const meta = routeMeta.get(routeId);
		if (
			meta &&
			isLikelyIndoorRoute({
				gearStyle: meta.gearStyle,
				name: meta.name,
				cragName: meta.cragName,
				tagsJson: meta.tagsJson
			})
		) {
			continue;
		}

		const stats = summarizeRouteAscents(rows);
		const decision = meta ? projectDecision(overrides, meta.provider, meta.externalId) : 'auto';
		if (decision === 'exclude') continue;
		const status =
			decision === 'include'
				? stats.sendCount > 0
					? 'sent'
					: 'open'
				: classifyRouteProject(stats);
		if (status === 'none') continue;
		// Stale open projects (no touch in a year) fall off — not actively projecting.
		if (status === 'open' && decision !== 'include' && !isTouchedWithin(stats.lastAttemptAt, now))
			continue;

		keepIds.add(routeId);
		const existing = db.select().from(projects).where(eq(projects.routeId, routeId)).get();
		const values = {
			status,
			attemptCount: stats.tryCount,
			firstAttemptAt: stats.firstAttemptAt,
			lastAttemptAt: stats.lastAttemptAt,
			sentAt: stats.sentAt,
			updatedAt
		};

		if (existing) {
			db.update(projects).set(values).where(eq(projects.id, existing.id)).run();
		} else {
			db.insert(projects)
				.values({
					routeId,
					...values
				})
				.run();
		}
	}

	const existingProjects = db
		.select({ id: projects.id, routeId: projects.routeId })
		.from(projects)
		.all();
	for (const row of existingProjects) {
		if (!keepIds.has(row.routeId)) {
			db.delete(projects).where(eq(projects.id, row.id)).run();
		}
	}
}

export type ProjectListItem = {
	id: number;
	status: string;
	attemptCount: number;
	tryCount: number;
	sessionCount: number;
	firstAttemptAt: string | null;
	lastAttemptAt: string | null;
	sentAt: string | null;
	routeId: number;
	routeProvider: string;
	selection: ProjectDecision;
	routeExternalId: string;
	routeName: string;
	gradeRaw: string | null;
	gradeBand: number | null;
	gradeScore: number | null;
	gradeSystem: string | null;
	/** No grade on theCrag: likely a new route the climber bolted or is working. */
	ungraded: boolean;
	/** theCrag Project flag from route info import (#77). */
	isProject: boolean;
	stars: number | null;
	cragName: string | null;
	parentName: string | null;
	areaLabel: string;
	cragPath: string | null;
	cragUrl: string | null;
	gearStyle: string | null;
	url: string | null;
	ascentExternalId: string | null;
	ascentUrl: string | null;
	href: string | null;
	publicBeta: ProjectPublicBeta | null;
};

export function isTheCragProjectFlag(isProject: number | null | undefined): boolean {
	return isProject === 1;
}

/**
 * Provisional multi-grade spans (e.g. 21-23, V1-3) often mean the line is still being
 * dialled in — closer to a new/ungraded project than to a settled midpoint grade.
 * Adjacent half-grades (V1/2, V5/6) are normal published notation and are excluded.
 */
export function isProvisionalGradeRange(gradeRaw: string | null | undefined): boolean {
	const raw = (gradeRaw ?? '').trim().replace(/\s+/g, '');
	if (!raw) return false;
	const ewbank = raw.match(/^(\d{1,2})[-–](\d{1,2})$/);
	if (ewbank) return Math.abs(Number(ewbank[1]) - Number(ewbank[2])) > 1;
	const v = raw.match(/^V(\d+)[/\-–]V?(\d+)([+-])?$/i);
	if (v) return Math.abs(Number(v[1]) - Number(v[2])) > 1;
	return false;
}

/**
 * theCrag returns ungraded routes with no grade (and band 0) and has no separate project
 * flag. Some areas grade open projects literally "Project" / "Proj", so count those too.
 * Wide provisional ranges (21-23, V1-3) also count for the New route? badge (#236).
 */
export function isUngradedRoute(gradeScore: number | null, gradeRaw: string | null): boolean {
	const raw = (gradeRaw ?? '').trim();
	if (/^(open\s+)?proj(ect)?\.?$/i.test(raw)) return true;
	if (isProvisionalGradeRange(raw)) return true;
	return (gradeScore == null || !Number.isFinite(gradeScore)) && !raw;
}

function areaLabel(parentName: string | null, cragName: string | null): string {
	const parent = parentName?.trim();
	const crag = cragName?.trim();
	if (parent && crag && parent !== crag) return `${parent} · ${crag}`;
	return parent || crag || '';
}

export function listProjects(status?: 'open' | 'sent' | 'archived'): ProjectListItem[] {
	ensureSchema();
	/** Prefer a send ascent when present, else the most recent tick (open projects). */
	const preferredAscentExternalId = sql<string | null>`(
		SELECT a.external_id FROM ascents a
		WHERE a.route_id = ${routes.id}
		ORDER BY a.is_send DESC, a.ascent_date DESC
		LIMIT 1
	)`;
	const preferredAscentUrl = sql<string | null>`(
		SELECT a.ascent_url FROM ascents a
		WHERE a.route_id = ${routes.id}
		ORDER BY a.is_send DESC, a.ascent_date DESC
		LIMIT 1
	)`;
	const q = db
		.select({
			id: projects.id,
			status: projects.status,
			attemptCount: projects.attemptCount,
			firstAttemptAt: projects.firstAttemptAt,
			lastAttemptAt: projects.lastAttemptAt,
			sentAt: projects.sentAt,
			routeId: routes.id,
			routeProvider: routes.provider,
			routeExternalId: routes.externalId,
			routeName: routes.name,
			gradeRaw: routes.gradeRaw,
			gradeBand: routes.gradeBand,
			gradeScore: routes.gradeScore,
			gradeSystem: routes.gradeSystem,
			isProject: routes.isProject,
			stars: routes.stars,
			cragName: routes.cragName,
			parentName: routes.parentName,
			cragPath: routes.cragPath,
			cragUrl: routes.cragUrl,
			gearStyle: routes.gearStyle,
			url: routes.url,
			betaJson: routes.betaJson,
			ascentExternalId: preferredAscentExternalId,
			ascentUrl: preferredAscentUrl
		})
		.from(projects)
		.innerJoin(routes, eq(projects.routeId, routes.id));

	const rows = status ? q.where(eq(projects.status, status)).all() : q.all();
	const datesQuery = db
		.select({ routeId: projects.routeId, ascentDate: ascents.ascentDate })
		.from(projects)
		.innerJoin(ascents, eq(ascents.routeId, projects.routeId));
	const projectDates = status
		? datesQuery.where(eq(projects.status, status)).all()
		: datesQuery.all();
	const sessionsByRoute = new Map<number, Set<string>>();
	for (const row of projectDates) {
		const day = calendarDay(row.ascentDate);
		if (!day) continue;
		const days = sessionsByRoute.get(row.routeId) ?? new Set<string>();
		days.add(day);
		sessionsByRoute.set(row.routeId, days);
	}
	const overrides = getProjectOverrides();
	return rows.map((row) => ({
		...row,
		selection: projectDecision(overrides, row.routeProvider, row.routeExternalId),
		tryCount: row.attemptCount,
		sessionCount: sessionsByRoute.get(row.routeId)?.size ?? 0,
		ungraded: isUngradedRoute(row.gradeScore, row.gradeRaw),
		isProject: isTheCragProjectFlag(row.isProject),
		areaLabel: areaLabel(row.parentName, row.cragName),
		href:
			row.ascentUrl ||
			(row.routeProvider === 'thecrag'
				? theCragBestLink({
						ascentId: row.ascentExternalId,
						routeId: row.routeExternalId,
						ancestorStub: row.cragPath,
						fallbackUrl: row.url
					})
				: row.url),
		publicBeta: projectPublicBetaFromJson(
			row.betaJson,
			row.routeProvider === 'thecrag' ? theCragRouteUrl(row.routeExternalId, row.cragPath) : row.url
		)
	}));
}

/**
 * Count of "working on" projects (same rule as listActiveProjects().workingOn) for the
 * sidebar badge. Reads one column instead of the full listProjects() join (#38).
 */
export function countActiveProjects(now: Date = localNow()): number {
	ensureSchema();
	const rows = db
		.select({
			lastAttemptAt: projects.lastAttemptAt,
			provider: routes.provider,
			externalId: routes.externalId
		})
		.from(projects)
		.innerJoin(routes, eq(routes.id, projects.routeId))
		.where(eq(projects.status, 'open'))
		.all();
	const overrides = getProjectOverrides();
	return rows.filter(
		(row) =>
			projectDecision(overrides, row.provider, row.externalId) === 'include' ||
			isTouchedWithin(row.lastAttemptAt, now)
	).length;
}

/** Pure helper (unit-tested): how many open rows were touched within the stale window. */
export function countTouched(
	rows: { lastAttemptAt: string | null }[],
	now: Date = localNow()
): number {
	return rows.filter((r) => isTouchedWithin(r.lastAttemptAt, now)).length;
}

/** Working-on (open, touched within a year) + recently-sent shelf (six calendar months). */
export function listActiveProjects(now: Date = localNow()) {
	const all = listProjects();
	const workingOn = all
		.filter(
			(p) =>
				p.status === 'open' && (p.selection === 'include' || isTouchedWithin(p.lastAttemptAt, now))
		)
		.sort((a, b) => String(b.lastAttemptAt ?? '').localeCompare(String(a.lastAttemptAt ?? '')));
	const recentlySent = all
		.filter((p) => p.status === 'sent' && isRecentlySent(p.sentAt, now))
		.sort((a, b) => String(b.sentAt ?? '').localeCompare(String(a.sentAt ?? '')));
	const earlierSelected = all.filter(
		(p) => p.status === 'sent' && p.selection === 'include' && !isRecentlySent(p.sentAt, now)
	);
	return { workingOn, recentlySent, earlierSelected };
}

type RankableProject = Pick<ProjectListItem, 'id' | 'sessionCount' | 'tryCount' | 'lastAttemptAt'>;

/** Rank open projects for the dashboard card (most sessions/tries, then recent). */
export function rankDashboardProjects<T extends RankableProject>(
	workingOn: T[],
	recentlySent: T[] = [],
	limit = 3
): T[] {
	const ranked = [...workingOn].sort((a, b) => {
		const bySessions = (b.sessionCount || 0) - (a.sessionCount || 0);
		if (bySessions !== 0) return bySessions;
		const byTries = (b.tryCount || 0) - (a.tryCount || 0);
		if (byTries !== 0) return byTries;
		return String(b.lastAttemptAt ?? '').localeCompare(String(a.lastAttemptAt ?? ''));
	});
	if (ranked.length >= limit) return ranked.slice(0, limit);
	const need = limit - ranked.length;
	const fill = recentlySent.filter((p) => !ranked.some((r) => r.id === p.id)).slice(0, need);
	return [...ranked, ...fill];
}

/**
 * Dashboard highlight: top open projects by sessions / tries logged,
 * then most recently touched. Falls back to recent sends if few open.
 */
export function listDashboardProjects(limit = 3, now: Date = localNow()): ProjectListItem[] {
	const { workingOn, recentlySent } = listActiveProjects(now);
	return rankDashboardProjects(workingOn, recentlySent, limit);
}

export function getProjectAttempts(routeId: number) {
	ensureSchema();
	const tickSettings = getTickTypeSettings();
	return db
		.select()
		.from(ascents)
		.where(eq(ascents.routeId, routeId))
		.orderBy(asc(ascents.ascentDate))
		.all()
		.filter((r) => isTickCountedInProjectsAndGoals(r.tickType, tickSettings));
}
