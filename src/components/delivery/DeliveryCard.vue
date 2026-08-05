<template>
  <n-card class="delivery-card" size="small">
    <n-space vertical size="small">
      <n-space justify="space-between" align="center">
        <span class="delivery-card__id">{{ delivery.id }}</span>
        <n-tag :type="deliveryStatusMeta[delivery.status].type" size="small">
          {{ deliveryStatusMeta[delivery.status].label }}
        </n-tag>
      </n-space>
      <p class="delivery-card__route">{{ delivery.sender.title }} → {{ delivery.recipient.title }}</p>
      <n-space justify="space-between" align="center" :size="12">
        <span>{{ delivery.distanceKm }} км</span>
        <span>~{{ delivery.etaMinutes }} мин</span>
        <span>{{ delivery.type }}</span>
      </n-space>
    </n-space>
  </n-card>
</template>

<script setup lang="ts">
import { NCard, NSpace, NTag } from 'naive-ui';
import { deliveryStatusMeta } from '@/helpers/deliveryLabels';
import type { Delivery } from '@/models/Delivery';

defineProps<{
  delivery: Delivery;
}>();

defineEmits<{ take: [string] }>();
</script>

<style scoped>
.delivery-card {
  width: 100%;
}

.delivery-card__id {
  font-weight: 600;
  font-size: 13px;
  color: rgba(128, 128, 128, 0.8);
}

.delivery-card__route {
  margin: 0;
  font-size: 14px;
}
</style>
