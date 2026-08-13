import { makeAutoObservable } from 'mobx';
import type { LatLng } from '@/types/place';

const [lat, lng] = (import.meta.env.VITE_DEFAULT_CENTER ?? '52.5200,13.4050').split(',').map(Number);

export const DEFAULT_CENTER: LatLng = { lat, lng };
export const DEFAULT_RADIUS_KM = 1.5;

export class ViewportStore {
  center: LatLng = { ...DEFAULT_CENTER };
  radiusKm: number = DEFAULT_RADIUS_KM;

  constructor() {
    makeAutoObservable(this);
  }

  setViewport(nextCenter: LatLng, nextRadiusKm: number) {
    this.center = nextCenter;
    this.radiusKm = nextRadiusKm;
  }
}

export const viewportStore = new ViewportStore();
