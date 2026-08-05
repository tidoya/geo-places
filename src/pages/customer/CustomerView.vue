<template>
  <div class="customer">
    <n-scrollbar class="customer__sidebar">
      <div class="customer__sidebar-inner">
        <h2 class="customer__heading">Мои заказы</h2>

        <n-empty v-if="myOrders.length === 0" description="Заказов пока нет" size="small" />

        <n-list v-else class="customer__list">
          <n-list-item v-for="order in myOrders" :key="order.id">
            <OrderCard :order="order" :active="order.id === selectedId" @select="selectedId = $event" />
          </n-list-item>
        </n-list>

        <OrderForm @submit="handleSubmit" />
      </div>
    </n-scrollbar>

    <div class="customer__content">
      <n-empty v-if="!selectedOrder" description="Выберите заказ" />

      <template v-else>
        <OrderDetails :order="selectedOrder" :couriers="couriers ?? []" :deliveries="deliveries ?? []" @pay="(id) => payOrder(id)" />
        <div v-if="activeDelivery" class="customer__track">
          <DeliveriesMap :deliveries="[activeDelivery]" />
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { NScrollbar, NEmpty, NList, NListItem } from 'naive-ui';
import { useOrders, useCouriers, useDeliveries, useDeliveryActions } from '@/composables/useDelivery';
import { OrderCard, OrderDetails, OrderForm, DeliveriesMap } from '@/components/delivery';
import type { CreateOrderPayload } from '@/types/delivery';

const CURRENT_CUSTOMER_ID = 'customer:0';

const { data: orders } = useOrders();
const { data: couriers } = useCouriers();
const { data: deliveries } = useDeliveries();
const { payOrder, createOrder } = useDeliveryActions();

const selectedId = ref<string | null>(null);

const myOrders = computed(() => (orders.value ?? []).filter((o) => o.customerId === CURRENT_CUSTOMER_ID));
const selectedOrder = computed(() => myOrders.value.find((o) => o.id === selectedId.value) ?? null);
const activeDelivery = computed(() =>
  deliveries.value?.find((d) => d.orderId === selectedOrder.value?.id && ['assigned', 'in_transit'].includes(d.status)),
);

function handleSubmit(payload: CreateOrderPayload) {
  const order = createOrder(CURRENT_CUSTOMER_ID, payload);
  selectedId.value = order.id;
}
</script>

<style scoped>
.customer {
  display: flex;
  height: 100%;
  overflow: hidden;
}

.customer__sidebar {
  width: 320px;
  min-width: 260px;
  border-right: 1px solid rgba(128, 128, 128, 0.25);
}

.customer__sidebar-inner {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.customer__heading {
  margin: 0;
  font-size: 18px;
}

.customer__list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.customer__content {
  flex: 1;
  min-width: 0;
  padding: 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.customer__track {
  height: 300px;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid rgba(128, 128, 128, 0.25);
}
</style>
