import { useState } from 'react';
import { loadSidebarWidth, saveSidebarWidth } from '@/components/places/sidebar';

export function useSidebarWidth() {
  const [width, setWidth] = useState<number>(loadSidebarWidth);

  function save() {
    saveSidebarWidth(width);
  }

  return { width, setWidth, save };
}
