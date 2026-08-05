<template>
  <header class="app-header">
    <div class="container app-header__inner">
      <RouterLink to="/about" class="app-header__title">GeoPlaces</RouterLink>
      <nav class="app-header__nav">
        <RouterLink v-for="item in navItems" :key="item.to" :to="item.to" class="app-header__link" exact-active-class="app-header__link--active">
          {{ item.label }}
        </RouterLink>
      </nav>

      <n-popover trigger="click" placement="bottom-end" class="app-header__settings-popover">
        <template #trigger>
          <n-button quaternary circle size="small" aria-label="Личные настройки">⚙️</n-button>
        </template>
        <div class="settings">
          <h4 class="settings__title">Настройки</h4>

          <div class="settings__row">
            <div class="settings__meta">
              <span class="settings__label">Тёмная тема</span>
              <span class="settings__hint">По умолчанию — как в системе</span>
            </div>
            <n-switch v-model:value="isDark" size="large">
              <template #checked-icon>
                <span class="settings__icon">🌙</span>
              </template>
              <template #unchecked-icon>
                <span class="settings__icon">☀️</span>
              </template>
            </n-switch>
          </div>
        </div>
      </n-popover>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { NPopover, NButton, NSwitch } from 'naive-ui';
import { useSettingsStore } from '@/stores/settings';
import { useAppTheme } from '@/composables/useAppTheme';

const navItems = [
  { label: 'Обо мне', to: '/about' },
  { label: 'Карта', to: '/map' },
  { label: 'Покупатель', to: '/customer' },
  { label: 'Курьер', to: '/courier' },
  { label: 'Диспетчер', to: '/dispatcher' },
];

const settings = useSettingsStore();
const { dark } = useAppTheme();

const isDark = computed({
  get: () => dark.value,
  set: (value: boolean) => settings.setThemePreference(value ? 'dark' : 'light'),
});
</script>

<style scoped>
.app-header {
  display: flex;
  align-items: center;
  padding: 16px 0;
  border-bottom: 1px solid rgba(128, 128, 128, 0.25);
}

.app-header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.app-header__title {
  font-weight: 600;
  text-decoration: none;
  color: inherit;
  white-space: nowrap;
}

.app-header__nav {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.app-header__link {
  text-decoration: none;
  color: inherit;
  padding: 6px 10px;
  border-radius: 6px;
}

.app-header__link:hover {
  background: rgba(128, 128, 128, 0.12);
}

.app-header__link--active {
  background: rgba(31, 111, 235, 0.15);
  color: #1f6feb;
  font-weight: 600;
}

.settings {
  width: 260px;
}

.settings__title {
  margin: 0 0 12px;
  font-size: 14px;
  color: rgba(128, 128, 128, 0.8);
}

.settings__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 8px 0;
}

.settings__row + .settings__row {
  border-top: 1px solid rgba(128, 128, 128, 0.15);
}

.settings__meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.settings__label {
  font-size: 14px;
  font-weight: 500;
}

.settings__hint {
  font-size: 12px;
  color: rgba(128, 128, 128, 0.7);
}

.settings__icon {
  font-size: 13px;
  line-height: 1;
}
</style>
