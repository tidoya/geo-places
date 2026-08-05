import { useQuery } from '@tanstack/vue-query';
import { computed, ref, toValue } from 'vue';
import { generateMockPlaces, MAX_PLACES } from '@/helpers/mockPlaces';
import { toBoundingBox } from '@/helpers/geo';
import { clamp } from '@/helpers/clamp';
import type { Place } from '@/models/Place';
import type { PlacesQuery } from '@/types/place';
import { useViewportStore } from '@/stores/viewport';

const PAGE_SIZE = 25;

export function usePlaces(extra: Partial<PlacesQuery> = {}) {
  const viewport = useViewportStore();
  const visibleCount = ref(PAGE_SIZE);

  const base = computed<PlacesQuery>(() => ({
    center: toValue(viewport.center),
    radiusKm: toValue(viewport.radiusKm),
    ...extra,
  }));

  const queryKey = computed(() => {
    const bbox = toBoundingBox(toValue(base));
    return [
      'places',
      [bbox.south, bbox.west, bbox.north, bbox.east].map((v) => v.toFixed(4)).join(','),
      toValue(base).categories?.join(',') ?? 'all',
    ];
  });

  const query = useQuery({
    queryKey,
    queryFn: () => generateMockPlaces(toBoundingBox(toValue(base)), toValue(base).categories),
  });

  const places = computed<Place[]>(() => query.data.value ?? []);
  const total = computed(() => places.value.length);
  const hasMore = computed(() => visibleCount.value < total.value);
  const visiblePlaces = computed(() => places.value.slice(0, visibleCount.value));

  function loadMore() {
    visibleCount.value = clamp(visibleCount.value + PAGE_SIZE, 0, MAX_PLACES);
  }

  function reset() {
    visibleCount.value = PAGE_SIZE;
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
