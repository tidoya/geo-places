export type Category = 'cafe' | 'restaurant' | 'bar' | 'park' | 'museum' | 'sight';

export type LatLng = {
  lat: number;
  lng: number;
};

export type BoundingBox = {
  south: number;
  west: number;
  north: number;
  east: number;
};

export type PlacesQuery = {
  center: LatLng;
  radiusKm: number;
  categories?: Category[];
};
