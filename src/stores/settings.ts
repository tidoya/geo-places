import { defineStore } from 'pinia';

export type ThemePreference = 'system' | 'light' | 'dark';

const STORAGE_KEY = 'geo-settings:theme';

function loadThemePreference(): ThemePreference {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored === 'light' || stored === 'dark' ? stored : 'system';
}

export const useSettingsStore = defineStore('settings', {
  state: () => ({
    themePreference: loadThemePreference(),
  }),
  actions: {
    setThemePreference(pref: ThemePreference) {
      this.themePreference = pref;
      localStorage.setItem(STORAGE_KEY, pref);
    },
  },
});
