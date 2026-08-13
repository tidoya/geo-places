import { useEffect, useRef } from 'react';
import { GeoJSONSource, LngLat, LngLatBounds, Map as MapLibreMap, setWorkerUrl } from 'maplibre-gl';
import type { MapLayerMouseEvent } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import type { Feature, FeatureCollection, Point } from 'geojson';
import { viewportStore } from '@/stores/viewport';
import type { Delivery } from '@/models/Delivery';
import './deliveriesMap.css';

export type DeliveriesMapProps = {
  deliveries: Delivery[];
  flyTo?: { latitude: number; longitude: number } | null;
  onSelect?: (deliveryId: string) => void;
};

const styleUrl = import.meta.env.VITE_MAP_STYLE_URL ?? 'https://tiles.openfreemap.org/styles/liberty';

type DeliveryPointProperties = { deliveryId: string; kind: 'sender' | 'recipient' };
type DeliveryFeatureCollection = FeatureCollection<Point, DeliveryPointProperties>;

function featureCollection(deliveries: Delivery[]): DeliveryFeatureCollection {
  return {
    type: 'FeatureCollection',
    features: deliveries.flatMap<Feature<Point, DeliveryPointProperties>>((d) => [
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
  };
}

function fitDeliveries(map: MapLibreMap, deliveries: Delivery[]) {
  if (deliveries.length === 0) return;
  const coords = deliveries.flatMap(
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

export function DeliveriesMap({ deliveries, flyTo, onSelect }: DeliveriesMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapLibreMap | null>(null);

  const deliveriesRef = useRef(deliveries);
  deliveriesRef.current = deliveries;

  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    setWorkerUrl(maplibreWorkerUrl);

    const map = new MapLibreMap({
      container,
      style: styleUrl,
      center: [viewportStore.center.lng, viewportStore.center.lat],
      zoom: 12,
    });
    mapRef.current = map;

    function onClusterClick(event: MapLayerMouseEvent) {
      const feature = event.features?.[0];
      if (!feature) return;
      const clusterId = feature.properties.cluster_id as number;
      const coordinates = (feature.geometry as Point).coordinates as [number, number];
      const source = map.getSource('deliveries') as GeoJSONSource;
      source.getClusterExpansionZoom(clusterId).then((zoom) => {
        map.easeTo({ center: coordinates, zoom });
      });
    }

    function onPointClick(event: MapLayerMouseEvent) {
      const deliveryId = event.features?.[0]?.properties?.deliveryId as string | undefined;
      if (!deliveryId) return;
      onSelectRef.current?.(deliveryId);
    }

    map.on('load', () => {
      map.addSource('deliveries', {
        type: 'geojson',
        data: featureCollection(deliveriesRef.current),
        cluster: true,
        clusterMaxZoom: 14,
        clusterRadius: 50,
      });

      map.addLayer({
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

      map.addLayer({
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

      map.addLayer({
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

      map.on('click', 'clusters', onClusterClick);
      map.on('click', 'unclustered-point', onPointClick);
      map.on('mouseenter', 'clusters', () => {
        map.getCanvas().style.cursor = 'pointer';
      });
      map.on('mouseleave', 'clusters', () => {
        map.getCanvas().style.cursor = '';
      });

      fitDeliveries(map, deliveriesRef.current);
    });

    const resizeObserver = new ResizeObserver(() => map.resize());
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const source = map?.getSource('deliveries') as GeoJSONSource | undefined;
    if (!map || !source) return;
    source.setData(featureCollection(deliveries));
    fitDeliveries(map, deliveries);
  }, [deliveries]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !flyTo) return;
    map.flyTo({ center: [flyTo.longitude, flyTo.latitude], zoom: 14 });
  }, [flyTo]);

  return <div ref={containerRef} className="deliveries-map"></div>;
}
