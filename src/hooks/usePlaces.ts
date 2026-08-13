import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { generateMockPlaces, MAX_PLACES } from '@/helpers/mockPlaces';
import { toBoundingBox } from '@/helpers/geo';
import { clamp } from '@/helpers/clamp';
import { viewportStore } from '@/stores/viewport';
import type { PlacesQuery } from '@/types/place';

const PAGE_SIZE = 25;

export function usePlaces(extra: Partial<PlacesQuery> = {}) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const base: PlacesQuery = {
    center: viewportStore.center,
    radiusKm: viewportStore.radiusKm,
    ...extra,
  };

  const bbox = toBoundingBox(base);
  const queryKey = ['places', [bbox.south, bbox.west, bbox.north, bbox.east].map((v) => v.toFixed(4)).join(','), base.categories?.join(',') ?? 'all'];

  const query = useQuery({
    queryKey,
    queryFn: () => generateMockPlaces(bbox, base.categories),
  });

  const places = query.data ?? [];
  const total = places.length;
  const hasMore = visibleCount < total;
  const visiblePlaces = places.slice(0, visibleCount);

  function loadMore() {
    setVisibleCount((count) => clamp(count + PAGE_SIZE, 0, MAX_PLACES));
  }

  function reset() {
    setVisibleCount(PAGE_SIZE);
  }

  return {
    isPending: query.isPending,
    isError: query.isError,
    refetch: query.refetch,
    isFetching: query.isFetching,
    places,
    total,
    visiblePlaces,
    visibleCount,
    hasMore,
    loadMore,
    reset,
  };
}
