<template>
  <div ref="container" class="deliveries-map"></div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { Map as MapLibreMap, GeoJSONSource, LngLat, LngLatBounds, setWorkerUrl } from 'maplibre-gl';
import type { MapLayerMouseEvent } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import type { Feature, FeatureCollection, Point } from 'geojson';
import type { Delivery } from '@/models/Delivery';
import { useViewportStore } from '@/stores/viewport';

const props = defineProps<{
  deliveries: Delivery[];
  flyTo?: { latitude: number; longitude: number } | null;
}>();

const emit = defineEmits<{ select: [string] }>();

type DeliveryPointProperties = { deliveryId: string; kind: 'sender' | 'recipient' };
type DeliveryFeatureCollection = FeatureCollection<Point, DeliveryPointProperties>;

const styleUrl = import.meta.env.VITE_MAP_STYLE_URL ?? 'https://tiles.openfreemap.org/styles/liberty';
const container = ref<HTMLDivElement | null>(null);
const viewport = useViewportStore();

let map: MapLibreMap | null = null;
let resizeObserver: ResizeObserver | null = null;

const features = computed<DeliveryFeatureCollection>(() => ({
  type: 'FeatureCollection',
  features: props.deliveries.flatMap<Feature<Point, DeliveryPointProperties>>((d) => [
    {
      type: 'Feature',
      properties: { deliveryId: d.id, kind: 'sender' },
      geometry: { type: 'Point', coordinates: [d.sender.longitude, d.sender.latitude] },
    },
    {
      type: 'Feature',
      properties: { deliveryId: d.id, kind: 'recipient' },
      geometry: { type: 'Point', coordinates: [d.recipient.longitude, d.recipient.latitude] },
    },
  ]),
}));

function updateSource() {
  const source = map?.getSource('deliveries') as GeoJSONSource | undefined;
  source?.setData(features.value);
}

function onClusterClick(event: MapLayerMouseEvent) {
  if (!map) return;
  const feature = event.features?.[0];
  if (!feature) return;
  const clusterId = feature.properties.cluster_id as number;
  const coordinates = (feature.geometry as Point).coordinates as [number, number];
  const source = map.getSource('deliveries') as GeoJSONSource;
  source.getClusterExpansionZoom(clusterId).then((zoom) => {
    map!.easeTo({ center: coordinates, zoom });
  });
}

function onPointClick(event: MapLayerMouseEvent) {
  const deliveryId = event.features?.[0]?.properties?.deliveryId as string | undefined;
  if (!deliveryId) return;
  emit('select', deliveryId);
}

function fitDeliveries() {
  if (!map || props.deliveries.length === 0) return;
  const coords = props.deliveries.flatMap(
    (d) =>
      [
        [d.sender.longitude, d.sender.latitude],
        [d.recipient.longitude, d.recipient.latitude],
      ] as [number, number][],
  );
  if (coords.length === 0) return;
  const [firstLng, firstLat] = coords[0];
  const bounds = coords.reduce(
    (acc, [lng, lat]) => acc.extend(new LngLat(lng, lat)),
    new LngLatBounds(new LngLat(firstLng, firstLat), new LngLat(firstLng, firstLat)),
  );
  map.fitBounds(bounds, { padding: 50, duration: 0 });
}

watch(
  () => props.deliveries,
  () => {
    updateSource();
    fitDeliveries();
  },
  { deep: true },
);

watch(
  () => props.flyTo,
  (target) => {
    if (!map || !target) return;
    map.flyTo({ center: [target.longitude, target.latitude], zoom: 14 });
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

  map.on('load', () => {
    map!.addSource('deliveries', {
      type: 'geojson',
      data: features.value,
      cluster: true,
      clusterMaxZoom: 14,
      clusterRadius: 50,
    });

    map!.addLayer({
      id: 'clusters',
      type: 'circle',
      source: 'deliveries',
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
      source: 'deliveries',
      filter: ['has', 'point_count'],
      layout: {
        'text-field': '{point_count_abbreviated}',
        'text-size': 12,
      },
      paint: { 'text-color': '#ffffff' },
    });

    map!.addLayer({
      id: 'unclustered-point',
      type: 'circle',
      source: 'deliveries',
      filter: ['!', ['has', 'point_count']],
      paint: {
        'circle-color': ['match', ['get', 'kind'], 'sender', '#1f6feb', '#c0392b'],
        'circle-radius': 8,
        'circle-stroke-width': 2,
        'circle-stroke-color': '#ffffff',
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

    fitDeliveries();
  });

  resizeObserver = new ResizeObserver(() => map?.resize());
  resizeObserver.observe(container.value);
});

onBeforeUnmount(() => {
  resizeObserver?.disconnect();
  map?.remove();
  map = null;
});
</script>

<style scoped>
.deliveries-map {
  width: 100%;
  height: 100%;
}
</style>
