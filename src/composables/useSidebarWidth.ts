import { ref } from 'vue';
import { loadSidebarWidth, saveSidebarWidth } from '@/components/places/sidebar';

export function useSidebarWidth() {
  const width = ref(loadSidebarWidth());

  function save() {
    saveSidebarWidth(width.value);
  }

  return { width, save };
}
