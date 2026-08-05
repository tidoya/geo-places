import { computed, watch } from 'vue';
import { useOsTheme, darkTheme, lightTheme } from 'naive-ui';
import type { GlobalThemeOverrides } from 'naive-ui';
import { useSettingsStore } from '@/stores/settings';

const themeOverrides: GlobalThemeOverrides = {
  common: {
    primaryColor: '#1f6feb',
    primaryColorHover: '#3a86f0',
    primaryColorPressed: '#1a5fd0',
    primaryColorSuppl: '#1f6feb',
    borderRadius: '8px',
    borderRadiusSmall: '6px',
    fontFamily: "system-ui, 'Segoe UI', Roboto, sans-serif",
  },
};

export function useAppTheme() {
  const settings = useSettingsStore();
  const osTheme = useOsTheme();

  const dark = computed(() => {
    if (settings.themePreference === 'light') return false;
    if (settings.themePreference === 'dark') return true;
    return osTheme.value === 'dark';
  });

  watch(
    dark,
    (isDark) => {
      document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
    },
    { immediate: true },
  );

  return {
    theme: computed(() => (dark.value ? darkTheme : lightTheme)),
    themeOverrides,
    dark,
  };
}
