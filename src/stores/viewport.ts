import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { LatLng } from '@/types/place';

const [lat, lng] = (import.meta.env.VITE_DEFAULT_CENTER ?? '52.5200,13.4050').split(',').map(Number);

export const DEFAULT_CENTER: LatLng = { lat, lng };
export const DEFAULT_RADIUS_KM = 1.5;

export const useViewportStore = defineStore('viewport', () => {
  const center = ref<LatLng>({ ...DEFAULT_CENTER });
  const radiusKm = ref(DEFAULT_RADIUS_KM);

  function setViewport(nextCenter: LatLng, nextRadiusKm: number) {
    center.value = nextCenter;
    radiusKm.value = nextRadiusKm;
  }

  return { center, radiusKm, setViewport };
});
