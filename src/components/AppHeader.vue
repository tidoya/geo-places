<script setup lang="ts"></script>

<template>
  <header class="app-header">
    <RouterLink to="/" class="app-header__title">GeoPlaces</RouterLink>
  </header>
</template>

<style scoped>
.app-header {
  display: flex;
  align-items: center;
  padding: 16px 24px;
  border-bottom: 1px solid rgba(128, 128, 128, 0.25);
}

.app-header__title {
  font-weight: 600;
  text-decoration: none;
  color: inherit;
}
</style>
