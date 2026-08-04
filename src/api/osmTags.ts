import type { Category } from '@/types/place';

export type TagMatch = {
  category: Category;
  match: Record<string, string>;
};

export const TAG_RULES: TagMatch[] = [
  { category: 'cafe', match: { amenity: 'cafe' } },
  { category: 'restaurant', match: { amenity: 'restaurant' } },
  { category: 'bar', match: { amenity: 'bar' } },
  { category: 'museum', match: { tourism: 'museum' } },
  { category: 'sight', match: { tourism: 'attraction' } },
  { category: 'sight', match: { tourism: 'viewpoint' } },
  { category: 'park', match: { leisure: 'park' } },
  { category: 'park', match: { leisure: 'garden' } },
];

export function categoryFromTags(tags: Record<string, string>): Category | null {
  const rule = TAG_RULES.find(({ match }) => Object.entries(match).every(([key, value]) => tags[key] === value));
  return rule?.category ?? null;
}

export function tagKeysForCategories(categories?: Category[]): string[] {
  const rules = categories?.length ? TAG_RULES.filter(({ category }) => categories.includes(category)) : TAG_RULES;
  return [...new Set(rules.map(({ match }) => Object.keys(match)[0]!))];
}
