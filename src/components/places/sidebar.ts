import { clamp } from '@/helpers/clamp';

export const SIDEBAR_MIN_WIDTH = 400;
export const SIDEBAR_MAX_WIDTH = 1000;
export const SIDEBAR_DEFAULT_WIDTH = 460;

const STORAGE_KEY = 'geo-places.sidebar-width';

export function loadSidebarWidth(): number {
  const raw = Number(localStorage.getItem(STORAGE_KEY));
  return Number.isFinite(raw) ? clamp(raw, SIDEBAR_MIN_WIDTH, SIDEBAR_MAX_WIDTH) : SIDEBAR_DEFAULT_WIDTH;
}

export function saveSidebarWidth(width: number) {
  localStorage.setItem(STORAGE_KEY, String(width));
}
