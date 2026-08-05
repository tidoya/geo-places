import { BaseModel } from './BaseModel';
import type { Category } from '@/types/place';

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
}
