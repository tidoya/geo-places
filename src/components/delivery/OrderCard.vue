<template>
  <n-card class="order-card" :class="{ 'order-card--active': active }" size="small" hoverable @click="$emit('select', order.id)">
    <n-space vertical size="small">
      <n-space justify="space-between" align="center">
        <span class="order-card__id">{{ order.id }}</span>
        <span class="order-card__date">{{ new Date(order.createdAt).toLocaleDateString() }}</span>
      </n-space>
      <n-space justify="space-between" align="center">
        <n-tag :type="orderStatusMeta[order.status].type" size="small">
          {{ orderStatusMeta[order.status].label }}
        </n-tag>
        <span class="order-card__payment">{{ order.paymentStatus }}</span>
        <span class="order-card__total">{{ order.total.toFixed(2) }} ₽</span>
      </n-space>
      <span class="order-card__items">{{ order.items.map((i) => i.name).join(', ') }}</span>
    </n-space>
  </n-card>
</template>

<script setup lang="ts">
import { NCard, NSpace, NTag } from 'naive-ui';
import { orderStatusMeta } from '@/helpers/deliveryLabels';
import type { Order } from '@/models/Order';

defineProps<{
  order: Order;
  active?: boolean;
}>();

defineEmits<{ select: [string] }>();
</script>

<style scoped>
.order-card {
  width: 100%;
  cursor: pointer;
}

.order-card--active {
  border-color: #1f6feb;
}

.order-card__id {
  font-weight: 600;
  font-size: 13px;
  color: rgba(128, 128, 128, 0.8);
}

.order-card__date {
  font-size: 12px;
  color: rgba(128, 128, 128, 0.7);
}

.order-card__payment {
  font-size: 12px;
  color: rgba(128, 128, 128, 0.8);
}

.order-card__total {
  font-weight: 600;
}

.order-card__items {
  font-size: 13px;
  color: rgba(128, 128, 128, 0.85);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
