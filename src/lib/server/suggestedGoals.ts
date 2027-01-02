/**
 * DB-backed suggested goals for the Goals page (#252).
 */
import { eq } from 'drizzle-orm';
import {
	buildSuggestedOutdoorGradeGoals,
	type SuggestedGoalAscent,
	type SuggestedGradeGoal
} from '#lib/suggestedGoals';
import { DEFAULT_LOCALE, type SupportedLocale } from '#lib/i18n';
import { getDisplayGradeSystems, getTickTypeSettings } from './appSettings';
import { isTickCountedInProjectsAndGoals } from '#lib/tickSettings';
import { db, ensureSchema } from './db';
import { ascents, routes } from './db/schema';
import { listGoals } from './goals';
import { localNow } from './today';

export type { SuggestedGradeGoal } from '#lib/suggestedGoals';
export { buildSuggestedOutdoorGradeGoals, nextGradeStep } from '#lib/suggestedGoals';

function loadSuggestedAscentRows(): SuggestedGoalAscent[] {
	const tickSettings = getTickTypeSettings();
	return db
		.select({
			ascentDate: ascents.ascentDate,
			tickType: ascents.tickType,
			isSend: ascents.isSend,
			effectiveGradeScore: ascents.effectiveGradeScore,
			gradeSystem: routes.gradeSystem,
			gearStyle: routes.gearStyle,
			routeName: routes.name,
			cragName: routes.cragName,
			tagsJson: routes.tagsJson
		})
		.from(ascents)
		.innerJoin(routes, eq(ascents.routeId, routes.id))
		.all()
		.filter((r) => isTickCountedInProjectsAndGoals(r.tickType, tickSettings));
}

/** Live suggestions for the Goals page. */
export function listSuggestedGradeGoals(
	locale: SupportedLocale = DEFAULT_LOCALE
): SuggestedGradeGoal[] {
	ensureSchema();
	const goals = listGoals(locale);
	return buildSuggestedOutdoorGradeGoals(loadSuggestedAscentRows(), {
		now: localNow(),
		gradeSystems: getDisplayGradeSystems(),
		activeGoals: goals,
		locale
	});
}
