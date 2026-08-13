import { makeAutoObservable } from 'mobx';

export type ThemePreference = 'system' | 'light' | 'dark';

const STORAGE_KEY = 'geo-settings:theme';

function loadThemePreference(): ThemePreference {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored === 'light' || stored === 'dark' ? stored : 'system';
}

export class SettingsStore {
  themePreference: ThemePreference = loadThemePreference();

  constructor() {
    makeAutoObservable(this);
  }

  setThemePreference(pref: ThemePreference) {
    this.themePreference = pref;
    localStorage.setItem(STORAGE_KEY, pref);
  }
}

export const settingsStore = new SettingsStore();
