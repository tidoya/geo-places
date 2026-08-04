import { Place } from '@/models/Place';
import type { BoundingBox, PlacesQuery } from '@/types/place';
import type { OverpassResponse } from '@/types/overpass';
import { tagKeysForCategories } from './osmTags';

const ENDPOINT = import.meta.env.VITE_OVERPASS_ENDPOINT ?? 'https://overpass-api.de/api/interpreter';

const EARTH_RADIUS_KM = 6371;
const DEG_TO_RAD = Math.PI / 180;

export function toBoundingBox(query: PlacesQuery): BoundingBox {
  const latDelta = query.radiusKm / EARTH_RADIUS_KM / DEG_TO_RAD;
  const lngDelta = query.radiusKm / (EARTH_RADIUS_KM * Math.cos(query.center.lat * DEG_TO_RAD) * DEG_TO_RAD);
  return {
    south: query.center.lat - latDelta,
    west: query.center.lng - lngDelta,
    north: query.center.lat + latDelta,
    east: query.center.lng + lngDelta,
  };
}

function buildQuery(query: PlacesQuery): string {
  const bbox = toBoundingBox(query);
  const bboxFilter = `${bbox.south},${bbox.west},${bbox.north},${bbox.east}`;
  const keys = tagKeysForCategories(query.categories);
  const unions = keys.map((key) => `node["${key}"](${bboxFilter});`).join('\n');

  return `[out:json][timeout:25];
(
${unions}
);
out center tags;
`;
}

export async function fetchPlaces(query: PlacesQuery): Promise<Place[]> {
  const body = `data=${encodeURIComponent(buildQuery(query))}`;
  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Accept: 'application/json',
    },
    body,
  });

  if (!response.ok) {
    throw new Error(`Overpass request failed with status ${response.status}`);
  }

  const data: OverpassResponse = await response.json();
  const places = data.elements.map(Place.fromApi).filter((p) => p !== null);

  const seen = new Set<string>();
  return places.filter((place) => {
    if (seen.has(place.id)) return false;
    seen.add(place.id);
    return true;
  });
}
