<script setup lang="ts"></script>

<template>
  <header class="app-header">
    <div class="container">
      <RouterLink to="/" class="app-header__title">GeoPlaces</RouterLink>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  display: flex;
  align-items: center;
  padding: 16px 0;
  border-bottom: 1px solid rgba(128, 128, 128, 0.25);
}

.app-header__title {
  font-weight: 600;
  text-decoration: none;
  color: inherit;
}
</style>
