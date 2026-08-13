import { useEffect, useState } from 'react';
import { settingsStore } from '@/stores/settings';

export function useAppTheme() {
  const [osDark, setOsDark] = useState<boolean>(() => window.matchMedia('(prefers-color-scheme: dark)').matches);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (event: MediaQueryListEvent) => setOsDark(event.matches);
    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  const dark = settingsStore.themePreference === 'dark' || (settingsStore.themePreference === 'system' && osDark);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  }, [dark]);

  return { dark };
}
