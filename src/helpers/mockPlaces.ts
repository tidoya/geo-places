import { Place } from '@/models/Place';
import type { BoundingBox, Category } from '@/types/place';

export const MAX_PLACES = 150;

const ALL_CATEGORIES: Category[] = ['cafe', 'restaurant', 'bar', 'park', 'museum', 'sight'];

const NAMES: Record<Category, string[]> = {
  cafe: ['Cafe Aurora', 'The Daily Grind', 'Blue Bean', 'Morning Brew', 'Corner Cup'],
  restaurant: ['Bella Casa', 'Golden Dragon', 'La Terrazza', 'Sakura Bistro', 'The Green Table'],
  bar: ['The Tap Room', 'Neon Lounge', 'Bar Luna', 'Craft & Co', 'The Hideout'],
  park: ['Central Meadow', 'Riverside Gardens', 'The Pines', 'City Arboretum', 'Hilltop Green'],
  museum: ['City Museum', 'Art Pavilion', 'History Hall', 'Modern Gallery', 'Science Center'],
  sight: ['Old Tower', 'Grand Fountain', 'St. Mark Square', 'The Observatory', 'Heritage Gate'],
};

const DESCRIPTIONS: Record<Category, string[]> = {
  cafe: ['Cozy spot for coffee and light bites.', 'Roastery with house-baked pastries.'],
  restaurant: ['Locally sourced seasonal dishes.', 'Family-run kitchen with homemade recipes.'],
  bar: ['Craft cocktails and live music.', 'Wide selection of local brews on tap.'],
  park: ['Open lawns and shaded walking paths.', 'Seasonal flower beds and picnic areas.'],
  museum: ['Exhibits spanning local history and art.', 'Interactive galleries for all ages.'],
  sight: ['Historic landmark with scenic views.', 'Iconic gathering point in the old town.'],
};

function hashSeed(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(rand: () => number, list: T[]): T {
  return list[Math.floor(rand() * list.length)]!;
}

export function generateMockPlaces(bbox: BoundingBox, categories?: Category[]): Place[] {
  const included = categories?.length ? categories : ALL_CATEGORIES;
  const seedInput = [
    bbox.south.toFixed(3),
    bbox.west.toFixed(3),
    bbox.north.toFixed(3),
    bbox.east.toFixed(3),
  ].join(',');
  const rand = mulberry32(hashSeed(seedInput));

  const lngRange = bbox.east - bbox.west;
  const latRange = bbox.north - bbox.south;

  const density = Math.min(0.5, (lngRange * latRange) / 0.02);
  const count = Math.max(1, Math.floor(MAX_PLACES * Math.min(1, density)));

  const places: Place[] = [];
  for (let i = 0; i < count; i++) {
    const category = pick(rand, included);
    places.push(
      new Place({
        id: `${seedInput}:${i}`,
        name: pick(rand, NAMES[category]),
        description: pick(rand, DESCRIPTIONS[category]),
        category,
        latitude: bbox.south + rand() * latRange,
        longitude: bbox.west + rand() * lngRange,
        rating: Number((3.5 + rand() * 1.5).toFixed(1)),
      }),
    );
  }

  return places;
}