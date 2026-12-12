import { weatherAscentDay } from './weatherKeys';
/** Shared exact place identity and date/coordinate rules for the map and logbook. */
export type MapLocation = {
	routeProvider: string | null;
	areaExternalId?: string | null;
	routeExternalId?: string | null;
	cragName: string | null;
	country: string | null;
	lat: number | null;
	lon: number | null;
};
export function validMapCoords(
	lat: number | null | undefined,
	lon: number | null | undefined
): boolean {
	return (
		lat != null &&
		lon != null &&
		Number.isFinite(lat) &&
		Number.isFinite(lon) &&
		Math.abs(lat) <= 90 &&
		Math.abs(lon) <= 180
	);
}
export function mapPlaceKey(row: MapLocation): string {
	const provider = row.routeProvider ?? 'unknown';
	if (row.areaExternalId) return JSON.stringify([provider, 'area', row.areaExternalId]);
	const name = (row.cragName ?? '').trim().toLowerCase();
	if (name && name !== 'unknown' && validMapCoords(row.lat, row.lon))
		return JSON.stringify([
			provider,
			'name',
			row.country?.trim().toLowerCase() ?? '',
			name,
			Math.round(row.lat! * 10) / 10,
			Math.round(row.lon! * 10) / 10
		]);
	return JSON.stringify([provider, 'route', row.routeExternalId ?? 'unknown']);
}
export type ClimbingPlace = {
	key: string;
	name: string;
	country: string | null;
	lat: number;
	lon: number;
	count: number;
	routes: number;
	firstDay: string | null;
	lastDay: string | null;
	href: string;
};
export function mapDay(raw: string | null): string | null {
	const day = weatherAscentDay(raw);
	return day?.startsWith('0000-') ? null : day;
}
export function wrapLongitude(lon: number): number {
	return ((((lon + 180) % 360) + 360) % 360) - 180;
}
/** Centre of the shortest arc containing all places, including across the date line. */
export function longitudeCentre(points: { lon: number }[]): number {
	if (!points.length) return 0;
	const values = points.map((p) => (p.lon + 360) % 360).sort((a, b) => a - b);
	let gap = -1,
		start = values[0],
		end = values[0];
	for (let i = 0; i < values.length; i++) {
		const next = i + 1 < values.length ? values[i + 1] : values[0] + 360;
		if (next - values[i] > gap) {
			gap = next - values[i];
			start = next;
			end = values[i] + 360;
		}
	}
	return wrapLongitude((start + end) / 2);
}
/** Web Mercator stops short of the poles. Keep stored locations untouched. */
export function mapLatitude(lat: number): number {
	return Math.max(-85.051129, Math.min(85.051129, lat));
}

/** Unwrap longitude around the shortest arc so fitBounds works across the date line. */
export function mapPlaceBounds(places: ClimbingPlace[]): [number, number, number, number] {
	const centre = longitudeCentre(places);
	let west = Infinity,
		south = Infinity,
		east = -Infinity,
		north = -Infinity;
	for (const place of places) {
		const lon = centre + wrapLongitude(place.lon - centre);
		const lat = mapLatitude(place.lat);
		west = Math.min(west, lon);
		south = Math.min(south, lat);
		east = Math.max(east, lon);
		north = Math.max(north, lat);
	}
	return [west, south, east, north];
}

/** Upstream holding area, not a climbing destination. Keep its logbook data. */
export function isDeletedAreaPlaceholder(name: string | null | undefined): boolean {
	return name?.trim().toLowerCase() === 'to be deleted';
}
