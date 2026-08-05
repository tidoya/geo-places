<template>
  <n-card class="order-details" size="small">
    <n-space vertical :size="16">
      <n-space justify="space-between" align="center">
        <h2 class="order-details__id">{{ order.id }}</h2>
        <n-tag :type="orderStatusMeta[order.status].type">{{ orderStatusMeta[order.status].label }}</n-tag>
      </n-space>

      <n-descriptions title="Адреса" :column="1" size="small" bordered>
        <n-descriptions-item label="Отправка">{{ order.sender.title }}</n-descriptions-item>
        <n-descriptions-item label="Получение">{{ order.recipient.title }}</n-descriptions-item>
      </n-descriptions>

      <n-descriptions title="Содержимое" :column="1" size="small" bordered>
        <n-descriptions-item v-for="(item, i) in order.items" :key="i" :label="item.name">
          {{ item.quantity }} × {{ (item.price * item.quantity).toFixed(2) }} ₽
        </n-descriptions-item>
        <n-descriptions-item label="Итого">{{ order.total.toFixed(2) }} ₽</n-descriptions-item>
      </n-descriptions>

      <n-descriptions title="Доставка" :column="1" size="small" bordered>
        <n-descriptions-item label="Статус">
          <template v-if="delivery">
            <n-tag :type="deliveryStatusMeta[delivery.status].type" size="small">
              {{ deliveryStatusMeta[delivery.status].label }}
            </n-tag>
            <span> · {{ delivery.type }} · {{ delivery.distanceKm }} км</span>
          </template>
          <span v-else>Доставка ещё не создана.</span>
        </n-descriptions-item>
        <n-descriptions-item label="Курьер">{{ courier?.name ?? order.courierId ?? 'не назначен' }}</n-descriptions-item>
      </n-descriptions>

      <n-button v-if="order.paymentStatus === 'unpaid'" type="primary" @click="$emit('pay', order.id)">
        Оплатить {{ order.total.toFixed(2) }} ₽
      </n-button>
    </n-space>
  </n-card>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { NCard, NSpace, NDescriptions, NDescriptionsItem, NTag, NButton } from 'naive-ui';
import { orderStatusMeta, deliveryStatusMeta } from '@/helpers/deliveryLabels';
import type { Order } from '@/models/Order';
import type { Courier } from '@/models/Courier';
import type { Delivery } from '@/models/Delivery';

const props = defineProps<{
  order: Order;
  couriers: Courier[];
  deliveries: Delivery[];
}>();

const emit = defineEmits<{ pay: [string]; selectDelivery: [string] }>();

const delivery = computed(() => props.deliveries.find((d) => d.orderId === props.order.id));
const courier = computed(() => props.couriers.find((c) => c.id === (delivery.value?.courierId ?? props.order.courierId)));
</script>

<style scoped>
.order-details {
  width: 100%;
}

.order-details__id {
  margin: 0;
  font-size: 20px;
}
</style>
