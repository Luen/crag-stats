import { expect, it } from 'vitest';
import { mapPlaceBounds, mapPlaceKey, validMapCoords, type ClimbingPlace } from './climbingMap';
const place = (key: string, lon: number, count = 1): ClimbingPlace => ({
	key,
	name: key,
	country: null,
	lat: 0,
	lon,
	count,
	routes: 1,
	firstDay: null,
	lastDay: null,
	href: '/logbook'
});
it('fits date-line places together on the shortest longitude arc', () => {
	expect(mapPlaceBounds([place('a', 179), place('b', -179)])).toEqual([-181, 0, -179, 0]);
});

it('fits a single place and clamps the poles for Web Mercator', () => {
	expect(mapPlaceBounds([place('a', 10)])).toEqual([10, 0, 10, 0]);
	expect(
		mapPlaceBounds([
			{ ...place('north', 10), lat: 90 },
			{ ...place('south', 20), lat: -90 }
		])
	).toEqual([10, -85.051129, 20, 85.051129]);
});
it('uses provider area identity and rejects invalid coordinates without rejecting zero', () => {
	const row = {
		routeProvider: 'thecrag',
		areaExternalId: '42',
		cragName: 'Before',
		country: 'AU',
		lat: 0,
		lon: 0
	};
	expect(mapPlaceKey(row)).toBe(mapPlaceKey({ ...row, cragName: 'After' }));
	expect(mapPlaceKey(row)).not.toBe(mapPlaceKey({ ...row, routeProvider: 'other' }));
	expect(validMapCoords(0, 0)).toBe(true);
	for (const [lat, lon] of [
		[NaN, 1],
		[1, 181],
		[91, 1],
		[Infinity, 0]
	])
		expect(validMapCoords(lat, lon)).toBe(false);
});
