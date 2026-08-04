import { BaseModel } from './BaseModel';
import type { Category } from '@/types/place';
import type { OverpassElement } from '@/types/overpass';
import { categoryFromTags } from '@/api/osmTags';

export type PlaceData = {
  id?: string;
  createdAt?: string;
  name: string;
  description?: string;
  category: Category;
  latitude: number;
  longitude: number;
  rating?: number;
};

export class Place extends BaseModel {
  name: string;
  description?: string;
  category: Category;
  latitude: number;
  longitude: number;
  rating?: number;

  constructor(data: Partial<PlaceData> = {}) {
    super(data);
    this.name = data.name ?? '';
    this.description = data.description;
    this.category = data.category ?? 'sight';
    this.latitude = data.latitude ?? 0;
    this.longitude = data.longitude ?? 0;
    this.rating = data.rating;
  }

  static fromApi(element: OverpassElement): Place | null {
    const tags = element.tags ?? {};
    const name = tags.name;
    const category = categoryFromTags(tags);
    if (!name || !category) return null;

    const point = element.lat != null && element.lon != null ? { lat: element.lat, lon: element.lon } : element.center;
    if (!point) return null;

    return new Place({
      id: `${element.type}/${element.id}`,
      name,
      description: tags.description,
      category,
      latitude: point.lat,
      longitude: point.lon,
    });
  }
}
