<template>
  <div class="home">
    <PlacesSidebar v-if="!collapsed" v-model:width="sidebarWidth" @toggle="collapsed = true" @resize-end="saveSidebarWidth" />
    <n-button v-else class="home__expand" size="small" @click="collapsed = false">Show places</n-button>
    <div class="home__map">
      <PlacesMap />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { NButton } from 'naive-ui';
import { PlacesSidebar, PlacesMap } from '@/components/places';
import { useSidebarWidth } from '@/composables/useSidebarWidth';

const { width: sidebarWidth, save: saveSidebarWidth } = useSidebarWidth();

const collapsed = ref(false);
</script>

<style scoped>
.home {
  position: relative;
  display: flex;
  height: 100%;
  overflow: hidden;
}

.home__expand {
  position: absolute;
  top: 12px;
  left: 12px;
  z-index: 3;
}

.home__map {
  flex: 1;
  min-width: 0;
  position: relative;
  border-left: 1px solid rgba(128, 128, 128, 0.25);
}
</style>
