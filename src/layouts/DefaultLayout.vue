<template>
  <div class="layout">
    <AppHeader />
    <main class="layout__content">
      <RouterView />
    </main>
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import { AppHeader, AppFooter } from '@/components/layout';
</script>

<style scoped>
.layout {
  height: 100vh;
  height: 100dvh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.layout__content {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
}
</style>
