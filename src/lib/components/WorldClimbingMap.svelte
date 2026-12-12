<script lang="ts">
	import type { Map as MapLibre } from 'maplibre-gl';
	import { useI18n } from '#lib/i18n';
	import type { ClimbingPlace } from '#lib/climbingMap';
	import type { PlaceMarker } from '#lib/climbingMapRenderer';
	import {
		DEFAULT_DATE_DISPLAY,
		formatCalendarDate,
		formatNumber,
		type DateDisplay
	} from '#lib/dates';
	import RichText from './RichText.svelte';

	let {
		places,
		dateDisplay = DEFAULT_DATE_DISPLAY
	}: { places: ClimbingPlace[]; dateDisplay?: DateDisplay } = $props();
	const legendId = $props.id();
	const i18n = useI18n();
	let map: MapLibre | undefined;
	let renderer: typeof import('#lib/climbingMapRenderer') | undefined;
	let status = $state<'loading' | 'ready' | 'unavailable'>('loading');
	let showHeatmap = $state(false);
	let markers = $state.raw<PlaceMarker[]>([]);
	let renderedPlaces: ClimbingPlace[];
	const placesByKey = $derived(new Map(places.map((place) => [place.key, place])));
	const max = $derived(Math.max(1, ...markers.map((marker) => marker.count)));
	let requestedMarker = $state<string | null>(null);
	let selected = $state.raw<{ marker: PlaceMarker; places: ClimbingPlace[] } | null>(null);
	let selectionVersion = 0;

	function clearSelection() {
		selectionVersion += 1;
		requestedMarker = null;
		selected = null;
	}

	function mountMap(container: HTMLDivElement) {
		let cancelled = false;
		const systemTheme = matchMedia('(prefers-color-scheme: dark)');
		const updateColours = () => {
			if (map && status === 'ready') renderer?.updateClimbingMapColours(map);
		};
		const themeObserver = new MutationObserver(updateColours);
		themeObserver.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ['data-theme']
		});
		systemTheme.addEventListener('change', updateColours);
		void import('#lib/climbingMapRenderer')
			.then((module) => {
				if (cancelled) return;
				renderer = module;
				renderedPlaces = places;
				const instance = module.createClimbingMap(container, places, {
					'Map.Title': i18n.t('cards.worldClimbingMap.ariaWorldwideClimbingPlaces'),
					'CooperativeGesturesHandler.WindowsHelpText': i18n.t(
						'cards.worldClimbingMap.gestureCtrlZoom'
					),
					'CooperativeGesturesHandler.MacHelpText': i18n.t(
						'cards.worldClimbingMap.gestureCommandZoom'
					),
					'CooperativeGesturesHandler.MobileHelpText': i18n.t(
						'cards.worldClimbingMap.gestureTouchPan'
					)
				});
				map = instance;
				instance.on('load', () => {
					status = 'ready';
					updateColours();
				});
				instance.on('movestart', clearSelection);
				instance.on('render', () => {
					if (status === 'ready' && !showHeatmap) markers = module.visiblePlaceMarkers(instance);
				});
				instance.on('webglcontextlost', () => {
					status = 'unavailable';
					clearSelection();
				});
				instance.on('webglcontextrestored', () => {
					status = 'ready';
					updateColours();
				});
				instance.on('error', () => {
					if (status === 'loading') status = 'unavailable';
				});
			})
			.catch(() => {
				if (!cancelled) status = 'unavailable';
			});
		return () => {
			cancelled = true;
			clearSelection();
			themeObserver.disconnect();
			systemTheme.removeEventListener('change', updateColours);
			map?.remove();
		};
	}

	$effect(() => {
		if (status !== 'ready' || !map || !renderer || renderedPlaces === places) return;
		clearSelection();
		markers = [];
		renderedPlaces = places;
		renderer.updateClimbingPlaces(map, places);
	});

	function setMapView(heatmap: boolean) {
		if (!map || !renderer || heatmap === showHeatmap) return;
		showHeatmap = heatmap;
		clearSelection();
		markers = [];
		map.setLayoutProperty(renderer.PLACES_LAYER, 'visibility', heatmap ? 'none' : 'visible');
		map.setLayoutProperty(renderer.HEATMAP_LAYER, 'visibility', heatmap ? 'visible' : 'none');
	}

	async function selectMarker(marker: PlaceMarker) {
		const wasSelected = requestedMarker === marker.id;
		clearSelection();
		if (wasSelected || !map || !renderer) return;
		requestedMarker = marker.id;
		const version = selectionVersion;
		try {
			const keys = await renderer.clusterPlaceKeys(map, marker);
			if (version !== selectionVersion) return;
			const matches = keys
				.flatMap((key) => placesByKey.get(key) ?? [])
				.sort((a, b) => b.count - a.count);
			if (matches.length) selected = { marker, places: matches };
			else clearSelection();
		} catch {
			if (version === selectionVersion) clearSelection();
		}
	}

	function pan(x: number, y: number) {
		if (map) {
			const { clientWidth, clientHeight } = map.getContainer();
			map.panBy([(x * clientWidth) / 4, (y * clientHeight) / 4], { duration: 0 });
		}
	}

	function label(marker: PlaceMarker) {
		const ascents = formatNumber(marker.count, dateDisplay);
		const place = placesByKey.get(marker.placeKey);
		return place
			? i18n.t('cards.worldClimbingMap.labelMarkerSingle', { place: place.name, ascents })
			: i18n.t('cards.worldClimbingMap.labelMarkerCluster', { places: marker.placeCount, ascents });
	}
</script>

{#if status !== 'unavailable'}
	<div class="controls">
		<div role="group" aria-label={i18n.t('cards.worldClimbingMap.ariaMapNavigation')}>
			<button
				type="button"
				disabled={status !== 'ready'}
				onclick={() => map?.zoomIn({ duration: 0 })}
				aria-label={i18n.t('cards.worldClimbingMap.ariaZoomIn')}
			>
				+
			</button>
			<button
				type="button"
				disabled={status !== 'ready'}
				onclick={() => map?.zoomOut({ duration: 0 })}
				aria-label={i18n.t('cards.worldClimbingMap.ariaZoomOut')}
			>
				−
			</button>
			<button
				type="button"
				disabled={status !== 'ready'}
				onclick={() => pan(-1, 0)}
				aria-label={i18n.t('cards.worldClimbingMap.ariaPanWest')}
			>
				←
			</button>
			<button
				type="button"
				disabled={status !== 'ready'}
				onclick={() => pan(1, 0)}
				aria-label={i18n.t('cards.worldClimbingMap.ariaPanEast')}
			>
				→
			</button>
			<button
				type="button"
				disabled={status !== 'ready'}
				onclick={() => pan(0, -1)}
				aria-label={i18n.t('cards.worldClimbingMap.ariaPanNorth')}
			>
				↑
			</button>
			<button
				type="button"
				disabled={status !== 'ready'}
				onclick={() => pan(0, 1)}
				aria-label={i18n.t('cards.worldClimbingMap.ariaPanSouth')}
			>
				↓
			</button>
			<button
				type="button"
				disabled={status !== 'ready'}
				onclick={() => map && renderer?.fitClimbingPlaces(map, places)}
			>
				{i18n.t('cards.worldClimbingMap.buttonFitPlaces')}
			</button>
			<button
				type="button"
				disabled={status !== 'ready'}
				onclick={() => map && renderer?.fitClimbingPlaces(map, [])}
			>
				{i18n.t('cards.worldClimbingMap.buttonWorld')}
			</button>
		</div>
		<div
			class="mode-select"
			role="group"
			aria-label={i18n.t('cards.worldClimbingMap.ariaMapDisplay')}
		>
			<button
				type="button"
				disabled={status !== 'ready'}
				aria-pressed={!showHeatmap}
				onclick={() => setMapView(false)}
			>
				{i18n.t('cards.worldClimbingMap.buttonPlaces')}
			</button>
			<button
				type="button"
				disabled={status !== 'ready'}
				aria-pressed={showHeatmap}
				onclick={() => setMapView(true)}
			>
				{i18n.t('cards.worldClimbingMap.buttonHeatmap')}
			</button>
		</div>
	</div>
{/if}
<div
	class="world-map"
	hidden={status === 'unavailable'}
	role="group"
	aria-label={i18n.t('cards.worldClimbingMap.ariaWorldwideClimbingPlaces')}
	aria-describedby={legendId}
>
	<div class="map-canvas" {@attach mountMap}></div>
	{#if status === 'loading'}
		<p class="map-loading">{i18n.t('cards.worldClimbingMap.loading')}</p>
	{:else if !showHeatmap}
		{#each markers as marker (marker.id)}
			{@const size = 28 + 24 * Math.sqrt(marker.count / max)}
			<button
				type="button"
				class="marker glow"
				style:left={`${marker.x}px`}
				style:top={`${marker.y}px`}
				style:min-width={`${size}px`}
				style:height={`${size}px`}
				style:--strength={0.25 + (0.65 * marker.count) / max}
				aria-label={label(marker)}
				aria-pressed={requestedMarker === marker.id}
				onclick={() => selectMarker(marker)}
				title={label(marker)}
			>
				{formatNumber(marker.count, dateDisplay)}
			</button>
		{/each}
	{/if}
</div>
<p class="legend" id={legendId}>
	{#if status === 'unavailable'}
		{i18n.t('cards.worldClimbingMap.unavailable')}
	{:else if showHeatmap}
		{i18n.t('cards.worldClimbingMap.legendHeatmap')}
	{:else}
		{i18n.t('cards.worldClimbingMap.legend')}
	{/if}
</p>
{#if selected}
	<section
		class="selection"
		aria-label={i18n.t('cards.worldClimbingMap.ariaSelectedMapPlaces')}
		aria-live="polite"
	>
		<h2>{label(selected.marker)}</h2>
		{#if selected.places.length > 1}<button
				type="button"
				onclick={() => {
					if (map && renderer && selected) renderer.fitClimbingPlaces(map, selected.places);
				}}
			>
				{i18n.t('cards.worldClimbingMap.buttonZoomToThesePlaces')}
			</button>{/if}
		<ul>
			{#each selected.places as p (p.key)}<li>
					<a href={p.href}>
						{i18n.t('cards.worldClimbingMap.linkPlaceAscents', {
							name: p.name,
							country: p.country ? ` · ${p.country}` : '',
							ascents: formatNumber(p.count, dateDisplay)
						})}
					</a>
					· {i18n.t('cards.worldClimbingMap.metaRoutesAndDates', {
						routes: p.routes,
						first: p.firstDay
							? formatCalendarDate(p.firstDay, dateDisplay)
							: i18n.t('cards.worldClimbingMap.labelDateUnknown'),
						last: p.lastDay
							? formatCalendarDate(p.lastDay, dateDisplay)
							: i18n.t('cards.worldClimbingMap.labelDateUnknownLower')
					})}
				</li>{/each}
		</ul>
	</section>
{/if}
<p class="credit">
	<RichText
		message={i18n.t('cards.worldClimbingMap.credit')}
		tokens={{
			naturalEarth: {
				kind: 'link',
				text: i18n.t('cards.worldClimbingMap.linkNaturalEarth'),
				href: 'https://www.naturalearthdata.com/about/terms-of-use/',
				external: true
			}
		}}
	/>
</p>

<style>
	.controls,
	.controls > div {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
		align-items: center;
	}
	.controls {
		justify-content: space-between;
		margin-bottom: 0.75rem;
		gap: 0.75rem;
	}
	button {
		border: 1px solid var(--line);
		background: var(--paper);
		color: var(--ink);
		padding: 0.35rem 0.55rem;
		border-radius: 0.5rem;
		font: inherit;
		cursor: pointer;
	}
	button[aria-pressed='true'] {
		border-color: var(--accent-2);
		background: var(--surface-2);
		font-weight: 700;
	}
	button:focus-visible {
		outline: 3px solid var(--accent);
		outline-offset: 3px;
	}
	.mode-select {
		padding: 0.2rem;
		border: 1px solid var(--line);
		border-radius: 0.65rem;
		background: var(--surface-2);
	}
	.mode-select button {
		min-height: 2rem;
		font-weight: 700;
	}
	.mode-select button[aria-pressed='false'] {
		background: transparent;
		border-color: transparent;
	}
	button:hover:not(:disabled) {
		border-color: var(--accent-2);
	}
	button:disabled {
		cursor: default;
		opacity: 0.6;
	}
	.world-map {
		position: relative;
		width: 100%;
		aspect-ratio: 2/1;
		min-height: 240px;
		background: var(--surface-2);
		border: 1px solid var(--line);
		border-radius: 1rem;
		overflow: hidden;
	}
	.map-canvas {
		position: absolute;
		inset: 0;
	}
	.map-canvas :global(canvas:focus-visible) {
		outline: 3px solid var(--accent);
		outline-offset: -3px;
	}
	.map-loading {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		margin: 0;
		color: var(--ink-muted);
		pointer-events: none;
	}
	.marker {
		position: absolute;
		transform: translate(-50%, -50%);
		border-radius: 50%;
		border: 2px solid var(--accent-2);
		padding: 0;
		background: var(--paper);
		color: var(--ink);
		font-size: 0.78rem;
		font-weight: 700;
		z-index: 1;
	}
	.marker.glow {
		box-shadow: 0 0 12px 6px
			color-mix(in srgb, var(--accent-2) calc(var(--strength) * 100%), transparent);
	}
	.marker[aria-pressed='true'] {
		outline: 3px solid var(--accent);
		outline-offset: 3px;
		z-index: 2;
	}
	.legend,
	.credit {
		font-size: 0.82rem;
		color: var(--ink-muted);
	}
	.selection {
		padding: 0.75rem;
		background: var(--surface-2);
		border-radius: 0.75rem;
		overflow-wrap: anywhere;
	}
	.selection h2 {
		font-size: 1rem;
	}
	.selection li {
		margin: 0.5rem 0;
	}
	.credit :global(a),
	.selection a {
		color: inherit;
		text-decoration: underline;
		text-underline-offset: 2px;
	}
	@media (max-width: 520px) {
		.world-map {
			aspect-ratio: 1.4/1;
		}
		.controls {
			font-size: 0.85rem;
		}
	}
</style>
