import { clamp } from '@/helpers/clamp';
import type { BoundingBox, LatLng, PlacesQuery } from '@/types/place';

const EARTH_RADIUS_KM = 6371;
const DEG_TO_RAD = Math.PI / 180;
const MAX_MERCATOR_LAT = 85.05112878;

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

export function haversineKm(a: LatLng, b: LatLng): number {
  const dLat = (b.lat - a.lat) * DEG_TO_RAD;
  const dLng = (b.lng - a.lng) * DEG_TO_RAD;
  const lat1 = a.lat * DEG_TO_RAD;
  const lat2 = b.lat * DEG_TO_RAD;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.min(1, Math.sqrt(h)));
}

export function viewportRadiusKm(center: LatLng, northLat: number): number {
  const north = { lat: clamp(northLat, -MAX_MERCATOR_LAT, MAX_MERCATOR_LAT), lng: center.lng };
  return haversineKm(center, north);
}
