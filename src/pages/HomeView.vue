<script setup lang="ts">
import { ref } from 'vue';
import { PlacesSidebar } from '@/components/places';
import { Button } from '@/components/common';
import { useSidebarWidth } from '@/composables/useSidebarWidth';

const { width: sidebarWidth, save: saveSidebarWidth } = useSidebarWidth();

const collapsed = ref(false);
</script>

<template>
  <div class="home">
    <PlacesSidebar v-if="!collapsed" v-model:width="sidebarWidth" @toggle="collapsed = true" @resize-end="saveSidebarWidth" />
    <Button v-else class="home__expand" variant="secondary" size="sm" @click="collapsed = false"> Show places </Button>
    <div class="home__map">
      <pre></pre>
      Map placeholder
    </div>
  </div>
</template>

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
  display: grid;
  place-content: center;
  overflow: auto;
  color: rgba(128, 128, 128, 0.6);
  border-left: 1px solid rgba(128, 128, 128, 0.25);
}

.home__map pre {
  max-width: 100%;
  margin: 0;
  overflow: auto;
  white-space: pre-wrap;
  word-break: break-word;
}
</style>
