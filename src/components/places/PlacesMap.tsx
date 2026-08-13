import { useEffect, useRef } from 'react';
import { GeoJSONSource, Map as MapLibreMap, setWorkerUrl } from 'maplibre-gl';
import type { MapLayerMouseEvent } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import type { Feature, FeatureCollection, Point } from 'geojson';
import { observer } from 'mobx-react-lite';
import { usePlaces } from '@/hooks/usePlaces';
import { selectionStore } from '@/stores/selection';
import { viewportStore } from '@/stores/viewport';
import { toBoundingBox, viewportRadiusKm } from '@/helpers/geo';
import { debounce } from '@/helpers/debounce';
import type { Place } from '@/models/Place';
import type { BoundingBox } from '@/types/place';
import './placesMap.css';

const styleUrl = import.meta.env.VITE_MAP_STYLE_URL ?? 'https://tiles.openfreemap.org/styles/liberty';

const VIEWPORT_SYNC_DEBOUNCE_MS = 2000;

type PlaceFeatureProperties = { id: string; name: string; category: string };
type PlaceFeatureCollection = FeatureCollection<Point, PlaceFeatureProperties>;

function boundingBoxToBounds(b: BoundingBox): [[number, number], [number, number]] {
  return [
    [b.west, b.south],
    [b.east, b.north],
  ];
}

function featureCollection(places: Place[]): PlaceFeatureCollection {
  return {
    type: 'FeatureCollection',
    features: places.map((p): Feature<Point, PlaceFeatureProperties> => ({
      type: 'Feature',
      properties: { id: p.id, name: p.name, category: p.category },
      geometry: { type: 'Point', coordinates: [p.longitude, p.latitude] },
    })),
  };
}

function applySelection(map: MapLibreMap, selectedId: string | null) {
  if (selectedId) {
    map.setFilter('selected-point', ['all', ['!', ['has', 'point_count']], ['==', ['get', 'id'], selectedId]]);
  } else {
    map.setFilter('selected-point', ['==', ['get', 'id'], '']);
  }
  map.getCanvas().style.cursor = selectedId ? 'pointer' : '';
}

export const PlacesMap = observer(function PlacesMap() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const { places } = usePlaces();

  const placesRef = useRef<Place[]>(places);
  placesRef.current = places;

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

    const scheduleViewportSync = debounce(() => {
      const { lat, lng } = map.getCenter();
      const radiusKm = viewportRadiusKm({ lat, lng }, map.getBounds().getNorth());
      viewportStore.setViewport({ lat, lng }, radiusKm);
    }, VIEWPORT_SYNC_DEBOUNCE_MS);

    function onClusterClick(event: MapLayerMouseEvent) {
      const feature = event.features?.[0];
      if (!feature) return;
      const clusterId = feature.properties.cluster_id as number;
      const coordinates = (feature.geometry as Point).coordinates as [number, number];
      const source = map.getSource('places') as GeoJSONSource;
      source.getClusterExpansionZoom(clusterId).then((zoom) => {
        map.easeTo({ center: coordinates, zoom });
      });
    }

    function onPointClick(event: MapLayerMouseEvent) {
      const id = event.features?.[0]?.properties?.id as string | undefined;
      if (!id) return;
      selectionStore.select(selectionStore.selectedId === id ? null : id);
    }

    map.on('move', scheduleViewportSync);

    map.on('load', () => {
      map.addSource('places', {
        type: 'geojson',
        data: featureCollection(placesRef.current),
        cluster: true,
        clusterMaxZoom: 14,
        clusterRadius: 50,
      });

      map.addLayer({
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

      map.addLayer({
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

      map.addLayer({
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

      map.addLayer({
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

      map.on('click', 'clusters', onClusterClick);
      map.on('click', 'unclustered-point', onPointClick);
      map.on('mouseenter', 'clusters', () => {
        map.getCanvas().style.cursor = 'pointer';
      });
      map.on('mouseleave', 'clusters', () => {
        map.getCanvas().style.cursor = '';
      });

      const bounds = boundingBoxToBounds(toBoundingBox({ center: viewportStore.center, radiusKm: viewportStore.radiusKm }));
      map.fitBounds(bounds, { duration: 0 });
    });

    const resizeObserver = new ResizeObserver(() => map.resize());
    resizeObserver.observe(container);

    return () => {
      scheduleViewportSync.cancel();
      resizeObserver.disconnect();
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const source = map?.getSource('places') as GeoJSONSource | undefined;
    source?.setData(featureCollection(places));
  }, [places]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !map.getLayer('selected-point')) return;
    applySelection(map, selectionStore.selectedId);
    const place = places.find((p) => p.id === selectionStore.selectedId);
    if (place) {
      map.flyTo({ center: [place.longitude, place.latitude], zoom: 13 });
    }
  }, [selectionStore.selectedId, places]);

  return <div ref={containerRef} className="places-map"></div>;
});
