import {
	Map as MapLibre,
	setWorkerUrl,
	type GeoJSONSource,
	type GeoJSONSourceSpecification,
	type ExpressionSpecification,
	type HeatmapLayerSpecification,
	type MapOptions,
	type StyleSpecification
} from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import 'maplibre-gl/dist/maplibre-gl.css';
import land from './assets/world-land.json';
import { mapLatitude, mapPlaceBounds, wrapLongitude, type ClimbingPlace } from './climbingMap';

export const PLACES_LAYER = 'places';
export const HEATMAP_LAYER = 'heatmap';

const landData: GeoJSONSourceSpecification['data'] = {
	type: 'FeatureCollection',
	features: [
		{
			type: 'Feature',
			properties: {},
			geometry: { type: 'MultiPolygon', coordinates: land.map((ring) => [ring]) }
		}
	]
};

function placeData(places: ClimbingPlace[]): GeoJSONSourceSpecification['data'] {
	return {
		type: 'FeatureCollection',
		features: places.map(({ lat, lon, key, count }) => ({
			type: 'Feature',
			geometry: { type: 'Point', coordinates: [lon, mapLatitude(lat)] },
			properties: { key, count }
		}))
	};
}

function mapColours(container: HTMLElement) {
	const tokens = getComputedStyle(container);
	return {
		water: tokens.getPropertyValue('--surface-2').trim(),
		land: tokens.getPropertyValue('--surface-3').trim(),
		coast: tokens.getPropertyValue('--ink-muted').trim(),
		cool: tokens.getPropertyValue('--accent-2').trim(),
		warm: tokens.getPropertyValue('--heat-3').trim(),
		hot: tokens.getPropertyValue('--heat-4').trim()
	};
}

function heatColours(colours: ReturnType<typeof mapColours>): HeatmapLayerSpecification {
	return {
		id: HEATMAP_LAYER,
		type: 'heatmap',
		source: 'ascents',
		layout: { visibility: 'none' },
		paint: {
			'heatmap-weight': [
				'interpolate',
				['linear'],
				['ln', ['+', 1, ['get', 'count']]],
				0,
				0,
				0.7,
				0.3,
				5,
				1
			],
			'heatmap-radius': ['interpolate', ['linear'], ['zoom'], 0, 22, 8, 30, 14, 38],
			'heatmap-color': heatRamp(colours)
		}
	};
}

function heatRamp({ cool, warm, hot }: ReturnType<typeof mapColours>): ExpressionSpecification {
	return [
		'interpolate',
		['linear'],
		['heatmap-density'],
		0,
		'transparent',
		0.35,
		cool,
		0.65,
		warm,
		1,
		hot
	];
}

export function createClimbingMap(
	container: HTMLElement,
	places: ClimbingPlace[],
	locale: MapOptions['locale']
) {
	const colour = mapColours(container);
	const data = placeData(places);
	const style: StyleSpecification = {
		version: 8,
		sources: {
			land: { type: 'geojson', data: landData },
			places: {
				type: 'geojson',
				data,
				cluster: true,
				clusterMaxZoom: 13,
				clusterRadius: 44,
				clusterProperties: { ascentCount: ['+', ['get', 'count']] }
			},
			ascents: { type: 'geojson', data }
		},
		layers: [
			{ id: 'water', type: 'background', paint: { 'background-color': colour.water } },
			{ id: 'land', type: 'fill', source: 'land', paint: { 'fill-color': colour.land } },
			{
				id: 'coast',
				type: 'line',
				source: 'land',
				paint: { 'line-color': colour.coast, 'line-opacity': 0.45 }
			},
			// Query visible points for native buttons above the canvas.
			{ id: PLACES_LAYER, type: 'circle', source: 'places', paint: { 'circle-opacity': 0 } },
			heatColours(colour)
		]
	};
	setWorkerUrl(workerUrl);
	const map = new MapLibre({
		container,
		style,
		attributionControl: false,
		locale,
		minZoom: -2,
		maxZoom: 16,
		dragRotate: false,
		pitchWithRotate: false,
		touchPitch: false,
		cooperativeGestures: true,
		fadeDuration: 0
	});
	map.touchZoomRotate.disableRotation();
	fitClimbingPlaces(map, places);
	return map;
}

export function fitClimbingPlaces(map: MapLibre, places: ClimbingPlace[]) {
	map.fitBounds(places.length ? mapPlaceBounds(places) : [-180, -70, 180, 83], {
		padding: 42,
		maxZoom: 12,
		duration: 0
	});
}

export function updateClimbingPlaces(map: MapLibre, places: ClimbingPlace[]) {
	const data = placeData(places);
	void map.getSource<GeoJSONSource>('places')?.setData(data);
	void map.getSource<GeoJSONSource>('ascents')?.setData(data);
	fitClimbingPlaces(map, places);
}

export function updateClimbingMapColours(map: MapLibre) {
	const colours = mapColours(map.getContainer());
	map.setPaintProperty('water', 'background-color', colours.water);
	map.setPaintProperty('land', 'fill-color', colours.land);
	map.setPaintProperty('coast', 'line-color', colours.coast);
	map.setPaintProperty(HEATMAP_LAYER, 'heatmap-color', heatRamp(colours));
}

export type PlaceMarker = {
	id: string;
	placeKey: string;
	clusterId?: number;
	count: number;
	placeCount: number;
	x: number;
	y: number;
};

export function visiblePlaceMarkers(map: MapLibre): PlaceMarker[] {
	const markers = new Map<string, PlaceMarker>();
	const centre = map.getCenter().lng;
	const { clientWidth, clientHeight } = map.getContainer();
	for (const feature of map.queryRenderedFeatures({ layers: [PLACES_LAYER] })) {
		if (feature.geometry.type !== 'Point') continue;
		const { cluster_id, point_count, ascentCount, count, key } = feature.properties as {
			cluster_id?: number;
			point_count?: number;
			ascentCount?: number;
			count?: number;
			key?: string;
		};
		const id = cluster_id === undefined ? key : `cluster-${cluster_id}`;
		if (!id || markers.has(id)) continue;
		const [lon, lat] = feature.geometry.coordinates;
		const { x, y } = map.project([centre + wrapLongitude(lon - centre), lat]);
		if (x < 0 || y < 0 || x > clientWidth || y > clientHeight) continue;
		markers.set(id, {
			id,
			placeKey: key ?? '',
			clusterId: cluster_id,
			count: ascentCount ?? count ?? 0,
			placeCount: point_count ?? 1,
			x,
			y
		});
	}
	return [...markers.values()];
}

export async function clusterPlaceKeys(map: MapLibre, marker: PlaceMarker): Promise<string[]> {
	if (marker.clusterId === undefined) return [marker.placeKey];
	const source = map.getSource<GeoJSONSource>('places');
	const leaves = await source?.getClusterLeaves(marker.clusterId, marker.placeCount, 0);
	return leaves?.map((leaf) => (leaf.properties as { key: string }).key) ?? [];
}
