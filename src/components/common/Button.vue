<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
    size?: 'sm' | 'md';
    disabled?: boolean;
    loading?: boolean;
    type?: 'button' | 'submit';
  }>(),
  {
    variant: 'primary',
    size: 'md',
    disabled: false,
    loading: false,
    type: 'button',
  },
);

defineEmits<{ click: [] }>();
</script>

<template>
  <button
    :type="type"
    class="main-button"
    :class="[`main-button--${variant}`, `main-button--${size}`]"
    :disabled="disabled || loading"
    @click="$emit('click')"
  >
    <span v-if="loading" class="main-button__spinner" aria-hidden="true"></span>
    <slot />
  </button>
</template>

<style scoped>
.main-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 1px solid transparent;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease,
    opacity 0.15s ease;
}

.main-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.main-button--sm {
  padding: 4px 10px;
  font-size: 13px;
}

.main-button--md {
  padding: 8px 16px;
  font-size: 14px;
}

.main-button--primary {
  background: #1f6feb;
  color: #ffffff;
}

.main-button--primary:hover:not(:disabled) {
  background: #1a5fd0;
}

.main-button--secondary {
  background: rgba(128, 128, 128, 0.12);
  color: inherit;
  border-color: rgba(128, 128, 128, 0.35);
}

.main-button--secondary:hover:not(:disabled) {
  background: rgba(128, 128, 128, 0.2);
}

.main-button--danger {
  background: #c0392b;
  color: #ffffff;
}

.main-button--danger:hover:not(:disabled) {
  background: #a93226;
}

.main-button--ghost {
  background: transparent;
  color: inherit;
}

.main-button--ghost:hover:not(:disabled) {
  background: rgba(128, 128, 128, 0.12);
}

.main-button__spinner {
  width: 14px;
  height: 14px;
  border: 2px solid rgba(255, 255, 255, 0.4);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
