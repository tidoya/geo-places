import { useQuery } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import { fetchPlaces, toBoundingBox } from '@/api/overpass'
import type { Place } from '@/models/Place'
import type { PlacesQuery } from '@/types/place'
import { useViewportStore } from '@/stores/viewport'

export function usePlaces(extra: Partial<PlacesQuery> = {}) {
  const viewport = useViewportStore()

  const base = computed<PlacesQuery>(() => ({
    center: toValue(viewport.center),
    radiusKm: toValue(viewport.radiusKm),
    ...extra,
  }))

  const queryRadiusKm = computed(() => toValue(base).radiusKm * 3)

  const queryKey = computed(() => {
    const bbox = toBoundingBox({ ...toValue(base), radiusKm: queryRadiusKm.value })
    return [
      'places',
      [bbox.south, bbox.west, bbox.north, bbox.east]
        .map((v) => v.toFixed(4))
        .join(','),
      toValue(base).categories?.join(',') ?? 'all',
    ]
  })

  const query = useQuery({
    queryKey,
    queryFn: () => fetchPlaces({ ...toValue(base), radiusKm: queryRadiusKm.value }),
  })

  const places = computed<Place[]>(() => query.data.value ?? [])

  return {
    isPending: query.isPending,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
    isFetching: query.isFetching,
    places,
  }
}