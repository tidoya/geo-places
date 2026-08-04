import { clamp } from '@/helpers/clamp';
import { SIDEBAR_MIN_WIDTH, SIDEBAR_MAX_WIDTH } from '@/components/places/sidebar';

export function startSidebarResize(event: PointerEvent, width: number, onWidth: (width: number) => void, onEnd: () => void) {
  event.preventDefault();
  const startX = event.clientX;
  const startWidth = width;

  const onMove = (moveEvent: PointerEvent) => {
    onWidth(clamp(startWidth + (moveEvent.clientX - startX), SIDEBAR_MIN_WIDTH, SIDEBAR_MAX_WIDTH));
  };
  const onUp = () => {
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    onEnd();
  };

  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
}
