<script setup lang="ts">
withDefaults(
  defineProps<{ label?: string }>(),
  { label: 'Loading…' },
)
</script>

<template>
  <div class="loading" role="status" aria-live="polite">
    <span class="loading__spinner" aria-hidden="true"></span>
    <span class="loading__label">{{ label }}</span>
  </div>
</template>

<style scoped>
.loading {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px 4px;
  color: rgba(128, 128, 128, 0.85);
}

.loading__spinner {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(128, 128, 128, 0.3);
  border-top-color: #1f6feb;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
  flex-shrink: 0;
}

.loading__label {
  font-size: 14px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>