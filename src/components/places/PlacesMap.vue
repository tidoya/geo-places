<template>
  <div ref="container" class="places-map"></div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { Map as MapLibreMap, GeoJSONSource, setWorkerUrl } from 'maplibre-gl';
import type { MapLayerMouseEvent } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import type { Feature, FeatureCollection, Point } from 'geojson';
import { usePlaces } from '@/composables/usePlaces';
import { useSelectionStore } from '@/stores/selection';
import { useViewportStore } from '@/stores/viewport';
import { toBoundingBox, viewportRadiusKm } from '@/helpers/geo';
import { debounce } from '@/helpers/debounce';
import type { BoundingBox } from '@/types/place';

const styleUrl = import.meta.env.VITE_MAP_STYLE_URL ?? 'https://tiles.openfreemap.org/styles/liberty';
const container = ref<HTMLDivElement | null>(null);

const VIEWPORT_SYNC_DEBOUNCE_MS = 2000;

let map: MapLibreMap | null = null;
let resizeObserver: ResizeObserver | null = null;

const { places } = usePlaces();
const viewport = useViewportStore();
const selection = useSelectionStore();

type PlaceFeatureProperties = { id: string; name: string; category: string };
type PlaceFeatureCollection = FeatureCollection<Point, PlaceFeatureProperties>;

function boundingBoxToBounds(b: BoundingBox): [[number, number], [number, number]] {
  return [
    [b.west, b.south],
    [b.east, b.north],
  ];
}

function featureCollection(): PlaceFeatureCollection {
  return {
    type: 'FeatureCollection',
    features: places.value.map((p): Feature<Point, PlaceFeatureProperties> => ({
      type: 'Feature',
      properties: { id: p.id, name: p.name, category: p.category },
      geometry: { type: 'Point', coordinates: [p.longitude, p.latitude] },
    })),
  };
}

function updateSource() {
  const source = map?.getSource('places') as GeoJSONSource | undefined;
  source?.setData(featureCollection());
}

function onClusterClick(event: MapLayerMouseEvent) {
  if (!map) return;
  const feature = event.features?.[0];
  if (!feature) return;
  const clusterId = feature.properties.cluster_id as number;
  const coordinates = (feature.geometry as Point).coordinates as [number, number];
  const source = map.getSource('places') as GeoJSONSource;
  source.getClusterExpansionZoom(clusterId).then((zoom) => {
    map!.easeTo({ center: coordinates, zoom });
  });
}

function onPointClick(event: MapLayerMouseEvent) {
  const id = event.features?.[0]?.properties?.id as string | undefined;
  if (!id) return;
  selection.select(selection.selectedId === id ? null : id);
}

function applySelection() {
  if (!map) return;
  if (selection.selectedId) {
    map.setFilter('selected-point', ['all', ['!', ['has', 'point_count']], ['==', ['get', 'id'], selection.selectedId]]);
  } else {
    map.setFilter('selected-point', ['==', ['get', 'id'], '']);
  }
  map.getCanvas().style.cursor = selection.selectedId ? 'pointer' : '';
}

function syncViewport() {
  if (!map) return;
  const { lat, lng } = map.getCenter();
  const radiusKm = viewportRadiusKm({ lat, lng }, map.getBounds().getNorth());
  viewport.setViewport({ lat, lng }, radiusKm);
}

const scheduleViewportSync = debounce(syncViewport, VIEWPORT_SYNC_DEBOUNCE_MS);

watch(places, updateSource);
watch(
  () => selection.selectedId,
  () => {
    applySelection();
    if (!map) return;
    const place = places.value.find((p) => p.id === selection.selectedId);
    if (!place) return;
    map.flyTo({ center: [place.longitude, place.latitude], zoom: 13 });
  },
);

onMounted(() => {
  if (!container.value) return;

  setWorkerUrl(maplibreWorkerUrl);

  map = new MapLibreMap({
    container: container.value,
    style: styleUrl,
    center: [viewport.center.lng, viewport.center.lat],
    zoom: 12,
  });

  map.on('move', scheduleViewportSync);

  map.on('load', () => {
    map!.addSource('places', {
      type: 'geojson',
      data: featureCollection(),
      cluster: true,
      clusterMaxZoom: 14,
      clusterRadius: 50,
    });

    map!.addLayer({
      id: 'clusters',
      type: 'circle',
      source: 'places',
      filter: ['has', 'point_count'],
      paint: {
        'circle-color': '#1f6feb',
        'circle-radius': ['step', ['get', 'point_count'], 20, 50, 30, 150, 40],
        'circle-stroke-width': 2,
        'circle-stroke-color': '#ffffff',
      },
    });

    map!.addLayer({
      id: 'cluster-count',
      type: 'symbol',
      source: 'places',
      filter: ['has', 'point_count'],
      layout: {
        'text-field': '{point_count_abbreviated}',
        'text-size': 12,
      },
      paint: {
        'text-color': '#ffffff',
      },
    });

    map!.addLayer({
      id: 'unclustered-point',
      type: 'circle',
      source: 'places',
      filter: ['!', ['has', 'point_count']],
      paint: {
        'circle-color': '#c0392b',
        'circle-radius': 8,
        'circle-stroke-width': 2,
        'circle-stroke-color': '#ffffff',
      },
    });

    map!.addLayer({
      id: 'selected-point',
      type: 'circle',
      source: 'places',
      filter: ['==', ['get', 'id'], ''],
      paint: {
        'circle-color': '#ffd166',
        'circle-radius': 8,
        'circle-stroke-width': 3,
        'circle-stroke-color': '#c0392b',
      },
    });

    map!.on('click', 'clusters', onClusterClick);
    map!.on('click', 'unclustered-point', onPointClick);
    map!.on('mouseenter', 'clusters', () => {
      map!.getCanvas().style.cursor = 'pointer';
    });
    map!.on('mouseleave', 'clusters', () => {
      map!.getCanvas().style.cursor = '';
    });

    const bounds = boundingBoxToBounds(toBoundingBox({ center: viewport.center, radiusKm: viewport.radiusKm }));
    map?.fitBounds(bounds, { duration: 0 });
  });

  resizeObserver = new ResizeObserver(() => map?.resize());
  resizeObserver.observe(container.value);
});

onBeforeUnmount(() => {
  scheduleViewportSync.cancel();
  resizeObserver?.disconnect();
  map?.remove();
  map = null;
});
</script>

<style scoped>
.places-map {
  width: 100%;
  height: 100%;
}
</style>
