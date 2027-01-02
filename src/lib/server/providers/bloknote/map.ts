/**
 * Bloknote `org.bloknote.logbook.tick` → canonical ascent (#529).
 *
 * Lexicon pinned at ecstrema/bloknote@017890c (13 December 2026). `knownValues` are open
 * sets, so unknown strings are tolerated rather than rejected.
 */
import { createHash } from 'node:crypto';
import { detectAndParseGrade } from '#lib/grades';
import { bandFromEwbank } from '#lib/grades/bands';
import type { GradeSystem } from '#lib/grades/conversions';
import { theCragGradeScore, theCragScoreToEwbank } from '#lib/grades/thecragScale';
import { localToday } from '../../today';
import { classifyTick, type CanonicalAscent, type CanonicalRoute } from '../types';
import type { AtprotoRecord } from './atproto';
import { countryFromName, type RouteLocation } from './location';
import { isOsmElementRef, osmKey, type OsmElementRef, type OsmRouteInfo } from './osm';

export const BLOKNOTE_PROVIDER = 'bloknote';

export type BloknoteTick = {
	subject?: OsmElementRef;
	outcome?: string;
	sendStyle?: string;
	attemptStyle?: string;
	hangs?: number;
	ascentInfo?: string[];
	comment?: string;
	name?: string;
	grade?: string;
	locationHint?: string[];
	climbedAt?: string;
	createdAt?: string;
};

const str = (v: unknown, max: number): string | undefined =>
	typeof v === 'string' && v.trim() ? v.trim().slice(0, max) : undefined;

/** Pure: keep only well-typed lexicon fields; never throws on malformed records. */
export function readTick(value: unknown): BloknoteTick | null {
	if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
	const v = value as Record<string, unknown>;
	if (v.$type !== undefined && v.$type !== 'org.bloknote.logbook.tick') return null;
	return {
		subject: isOsmElementRef(v.subject)
			? {
					type: v.subject.type,
					id: v.subject.id,
					version:
						typeof (v.subject as { version?: unknown }).version === 'number'
							? ((v.subject as { version: number }).version ?? null)
							: null
				}
			: undefined,
		outcome: str(v.outcome, 40),
		sendStyle: str(v.sendStyle, 40),
		attemptStyle: str(v.attemptStyle, 40),
		hangs: typeof v.hangs === 'number' && Number.isInteger(v.hangs) ? v.hangs : undefined,
		ascentInfo: Array.isArray(v.ascentInfo)
			? v.ascentInfo.filter((s): s is string => typeof s === 'string').map((s) => s.toLowerCase())
			: undefined,
		comment: str(v.comment, 3000),
		name: str(v.name, 300),
		grade: str(v.grade, 40),
		locationHint: Array.isArray(v.locationHint)
			? v.locationHint
					.filter((s): s is string => typeof s === 'string' && s.trim() !== '')
					.map((s) => s.trim().slice(0, 300))
					.slice(0, 50)
			: undefined,
		climbedAt: str(v.climbedAt, 64),
		createdAt: str(v.createdAt, 64)
	};
}

/**
 * Pure: Bloknote outcome/style → one of our tick keys. Returns null for a minimal tick
 * (no outcome), which is stored but counts as neither a send nor an attempt.
 */
export function tickTypeFor(tick: BloknoteTick): string | null {
	const info = new Set(tick.ascentInfo ?? []);
	const outcome = tick.outcome?.toLowerCase();
	if (outcome === 'send') {
		if (info.has('solo')) {
			if (info.has('aid')) return 'aid solo';
			return info.has('toprope') ? 'roped solo' : 'solo';
		}
		if (info.has('toprope')) return 'top rope';
		// Following a pitch is not a lead, and an aided ascent is not a free one: neither may
		// fall through to the red point default.
		if (info.has('second')) return 'second';
		if (info.has('aid')) return 'aid';
		if (info.has('dab')) return 'dab';
		switch (tick.sendStyle?.toLowerCase()) {
			case 'onsight':
				return 'onsight';
			case 'flash':
				return 'flash';
			case 'pinkpoint':
				return 'pink point';
			default:
				// Lexicon: redpoint is the default send style.
				return 'red point';
		}
	}
	if (outcome === 'attempt') {
		const style = tick.attemptStyle?.toLowerCase();
		if (style === 'bailed') return 'retreat';
		// Reached the top with rests. Bloknote's "hangdog" only means "not known whether they
		// topped out" (ecstrema/bloknote#543), so an attempt with no style stays generic.
		if (style === 'to top') return 'hang dog';
		return 'attempt';
	}
	return null;
}

/** Bloknote's date picker stores noon UTC and its importer stores midnight UTC for a bare date. */
const DATE_ONLY_RE = /T(?:00|12):00:00(?:\.0+)?Z$/;

/**
 * The climber's calendar day. A tick made in the app is a UTC instant (`toISOString()`), so a
 * morning in Australia is still the day before in UTC: convert it to the display time zone.
 * Date-only values and timestamps with their own offset keep the day as written.
 */
export function ascentDay(
	iso: string | undefined,
	localDay: (instant: Date) => string = localToday
): string | null {
	const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso ?? '');
	if (!m) return null;
	const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
	if (d.getUTCFullYear() !== +m[1] || d.getUTCMonth() !== +m[2] - 1 || d.getUTCDate() !== +m[3]) {
		return null;
	}
	const written = `${m[1]}-${m[2]}-${m[3]}`;
	if (!iso || !/T.*Z$/.test(iso) || DATE_ONLY_RE.test(iso)) return written;
	const instant = new Date(iso);
	return Number.isFinite(instant.getTime()) ? localDay(instant) : written;
}

const OSM_SCALE: Record<string, { expect: GradeSystem; system?: string; boulder?: boolean }> = {
	french: { expect: 'french' },
	yds_class: { expect: 'yds' },
	ewbank: { expect: 'ewbank', system: 'AU' },
	font: { expect: 'font', system: 'FB', boulder: true },
	hueco: { expect: 'v_scale', system: 'V', boulder: true }
};

/** French grades without a letter, read the way Bloknote reads them. A bare 6 or above is not one. */
const FRENCH_BARE = /^([1-5])([+-]?)$/;
/** Widest split grade worth a midpoint, in theCrag score points (about two letters). */
const MAX_FRENCH_SPLIT = 50;

function frenchLabelScore(label: string): number | null {
	const bare = FRENCH_BARE.exec(label);
	if (!bare) return theCragGradeScore('FR', label);
	return theCragGradeScore('FR', bare[1] + (bare[2] === '-' ? 'a' : bare[2] === '+' ? 'c' : 'b'));
}

/**
 * Pure: text known to be French → route score. Covers what OSM holds beyond `6a+`: bare
 * numbers (`5`, `5+`) and split grades (`6a/6a+`, `6a/+`, `6a+/b`, `5/6`), scored at the midpoint.
 */
export function frenchScore(raw: string): number | null {
	const text = raw.trim().toLowerCase().replace(/\s+/g, '');
	const single = frenchLabelScore(text);
	if (single != null) return theCragScoreToEwbank(single);
	const split = /^([1-9](?:[a-c]\+?|[+-])?)[/-]([1-9]?(?:[a-c]\+?|\+)?)$/.exec(text);
	if (!split || !split[2]) return null;
	let [, low, high] = split;
	if (/^[1-5]$/.test(low) && high === String(Number(low) + 1)) {
		// "5/6" is the step between the two numbers.
		low = `${low}c+`;
		high = `${high}a`;
	} else if (high === '+') high = `${low}+`;
	else if (/^[a-c]/.test(high)) high = low[0] + high;
	const a = frenchLabelScore(low);
	const b = frenchLabelScore(high);
	if (a == null || b == null || b <= a || b - a > MAX_FRENCH_SPLIT) return null;
	return theCragScoreToEwbank((a + b) / 2);
}

const EWBANK_COUNTRIES = new Set(['australia', 'new zealand', 'south africa']);

type GradeFields = Pick<CanonicalRoute, 'gradeRaw' | 'gradeScore' | 'gradeBand' | 'gradeSystem'>;

function unscored(text: string | null): GradeFields {
	return { gradeRaw: text, gradeScore: null, gradeBand: null, gradeSystem: 'unknown' };
}

/**
 * Pure: score a grade only when its scale is known and the parser agrees with it. Grade
 * honesty: a bare "7" may be UIAA, Ewbank or V, so unknown scales keep raw text only.
 */
export function gradeFields(
	text: string | null | undefined,
	opts: { scale?: string | null; gearStyle?: string | null; country?: string | null }
): GradeFields {
	const raw = text?.trim() || null;
	if (!raw) return unscored(null);
	let expect: GradeSystem | null = null;
	let system: string | undefined;
	let gearStyle = opts.gearStyle ?? null;
	if (opts.scale) {
		const known = OSM_SCALE[opts.scale];
		if (!known) return unscored(raw);
		expect = known.expect;
		system = known.system;
		if (known.boulder) gearStyle = 'Boulder';
	}
	if (opts.scale === 'french' && !/boulder/i.test(gearStyle ?? '')) {
		const score = frenchScore(raw);
		if (score == null) return unscored(raw);
		return {
			gradeRaw: raw,
			gradeScore: score,
			gradeBand: bandFromEwbank(score)?.id ?? null,
			gradeSystem: 'french'
		};
	}
	// Free text with capitals ("6A") is how Font boulders are written, but the parser would
	// read it as French. Without a scale or discipline it stays unscored.
	if (!expect && /^[1-9][ABC]\+?$/.test(raw)) return unscored(raw);
	const parsed = detectAndParseGrade(raw, { gearStyle, gradeSystem: system });
	if (parsed.score == null) return unscored(raw);
	if (expect && parsed.system !== expect) return unscored(raw);
	if (!expect && parsed.system === 'ewbank' && /^\d{1,2}$/.test(raw)) {
		// Free-text grade with no scale: bare digits are Ewbank only where Ewbank is used.
		if (!EWBANK_COUNTRIES.has((opts.country ?? '').trim().toLowerCase())) return unscored(raw);
	}
	return {
		gradeRaw: raw,
		gradeScore: parsed.score,
		gradeBand: parsed.band?.id ?? null,
		gradeSystem: parsed.system
	};
}

/** Stable id for a route that is not on OSM: survives re-sync, so FA marks and overrides stick. */
export function unmappedRouteId(tick: BloknoteTick): string {
	const norm = (s: string | undefined) => (s ?? '').trim().toLowerCase().replace(/\s+/g, ' ');
	const key = [norm(tick.name), norm(tick.grade), ...(tick.locationHint ?? []).map(norm)].join(
		'\u001f'
	);
	return `name:${createHash('sha256').update(key).digest('hex').slice(0, 20)}`;
}

export type MapResult =
	| { ok: true; ascent: CanonicalAscent }
	| { ok: false; reason: 'invalid' | 'osm-missing' | 'no-route' };

/**
 * Pure: one listRecords entry → canonical ascent. `osm` holds looked-up OSM elements;
 * a subject tick whose element is missing is skipped (`osm-missing`), never stored nameless.
 * `locations` is optional detail: a route without one keeps a null country and crag.
 */
export function mapBloknoteTick(
	record: AtprotoRecord,
	osm: Map<string, OsmRouteInfo>,
	locations: Map<string, RouteLocation> = new Map()
): MapResult {
	const tick = readTick(record.value);
	if (!tick) return { ok: false, reason: 'invalid' };

	let route: CanonicalRoute;
	if (tick.subject) {
		const info = osm.get(osmKey(tick.subject));
		if (!info) return { ok: false, reason: 'osm-missing' };
		const { type, id } = tick.subject;
		const place = locations.get(osmKey(tick.subject));
		const areas = place?.areas ?? [];
		route = {
			provider: BLOKNOTE_PROVIDER,
			externalId: `osm:${type}/${id}`,
			name: info.name ?? tick.name ?? `OSM ${type} ${id}`,
			...gradeFields(info.grade?.text, { scale: info.grade?.scale, gearStyle: info.gearStyle }),
			gearStyle: info.gearStyle,
			heightM: info.heightM,
			bolts: info.bolts,
			url: `https://www.openstreetmap.org/${type}/${id}`,
			country: place?.country ?? null,
			cragName: areas[0] ?? null,
			cragPath: areas.length ? [place?.country, ...areas].filter(Boolean).join(' > ') : null,
			parentName: areas.length > 1 ? areas[areas.length - 1] : null,
			lat: info.lat,
			lon: info.lon
		};
	} else {
		if (!tick.name) return { ok: false, reason: 'no-route' };
		const path = tick.locationHint ?? [];
		const country = countryFromName(path[0]);
		// A hint that is only a country names no crag.
		const crag = country && path.length === 1 ? null : (path.at(-1) ?? null);
		route = {
			provider: BLOKNOTE_PROVIDER,
			externalId: unmappedRouteId(tick),
			name: tick.name,
			...gradeFields(tick.grade, { country }),
			country,
			cragName: crag,
			cragPath: path.length ? path.join(' > ') : null
		};
	}

	const tickType = tickTypeFor(tick);
	const { isSend, isAttempt } = classifyTick(tickType);
	const info = new Set(tick.ascentInfo ?? []);
	const ascentGearStyle = info.has('toprope') ? 'Top rope' : info.has('aid') ? 'Aid' : null;
	return {
		ok: true,
		ascent: {
			provider: BLOKNOTE_PROVIDER,
			externalId: record.uri,
			route,
			ascentDate: ascentDay(tick.climbedAt),
			logDate: tick.createdAt ?? null,
			tickType,
			tickLabel: tickType,
			ascentGearStyle,
			ascentGradeRaw: route.gradeRaw ?? null,
			effectiveGradeRaw: route.gradeRaw ?? null,
			effectiveGradeScore: route.gradeScore ?? null,
			effectiveGradeBand: route.gradeBand ?? null,
			// Public upstream, but stored as an owner-only note like every other comment.
			comment: tick.comment ?? null,
			isSend,
			isAttempt,
			rawJson: JSON.stringify(record.value)
		}
	};
}
