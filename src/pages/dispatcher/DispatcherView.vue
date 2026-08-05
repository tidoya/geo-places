<template>
  <div class="dispatcher">
    <n-card size="small" title="Сводка">
      <n-space :size="16" wrap>
        <n-statistic label="Всего заказов" :value="statusCounts.total" />
        <n-statistic label="Новых" :value="statusCounts.new" />
        <n-statistic label="Оплачено" :value="statusCounts.paid" />
        <n-statistic label="В пути" :value="statusCounts.in_progress" />
        <n-statistic label="Доставлено" :value="statusCounts.delivered" />
      </n-space>
    </n-card>

    <n-card size="small" title="Курьеры">
      <n-empty v-if="!(couriers && couriers.length)" description="Курьеров нет" size="small" />
      <n-list v-else>
        <n-list-item v-for="courier in couriers" :key="courier.id">
          <n-space align="center" :size="12">
            <span>{{ courier.name }}</span>
            <n-tag :type="courierStatusMeta[courier.status].type" size="small">
              {{ courierStatusMeta[courier.status].label }}
            </n-tag>
            <span class="dispatcher__muted">активных: {{ courierActiveCount(courier.id) }}</span>
          </n-space>
        </n-list-item>
      </n-list>
    </n-card>

    <n-card size="small" title="Неназначенные доставки">
      <n-empty v-if="unassigned.length === 0" description="Неназначенных доставок нет" size="small" />
      <n-space v-else vertical :size="8">
        <n-space v-for="delivery in unassigned" :key="delivery.id" align="center" :size="12">
          <span class="dispatcher__route">{{ delivery.sender.title }} → {{ delivery.recipient.title }}</span>
          <n-select
            v-model:value="assignment[delivery.id]"
            :options="courierOptions"
            placeholder="— Выберите курьера —"
            size="small"
            class="dispatcher__select"
          />
          <n-button type="primary" size="small" @click="handleAssign(delivery.id)">Назначить</n-button>
        </n-space>
      </n-space>
    </n-card>

    <n-card size="small" title="Заказы">
      <n-data-table :columns="columns" :data="orders ?? []" size="small" />
    </n-card>
  </div>
</template>

<script setup lang="ts">
import { computed, h, reactive } from 'vue';
import { NCard, NSpace, NStatistic, NList, NListItem, NEmpty, NTag, NSelect, NButton, NDataTable } from 'naive-ui';
import type { DataTableColumns, SelectOption } from 'naive-ui';
import { useOrders, useCouriers, useDeliveries, useDeliveryActions } from '@/composables/useDelivery';
import { orderStatusMeta, courierStatusMeta } from '@/helpers/deliveryLabels';
import type { Order } from '@/models/Order';

const { data: orders } = useOrders();
const { data: couriers } = useCouriers();
const { data: deliveries } = useDeliveries();
const { assignDelivery } = useDeliveryActions();

const unassigned = computed(() => (deliveries.value ?? []).filter((d) => d.status === 'available'));
const assignment = reactive<Record<string, string>>({});

function courierActiveCount(courierId: string) {
  return (deliveries.value ?? []).filter((d) => d.courierId === courierId && d.status !== 'delivered').length;
}

const courierOptions = computed<SelectOption[]>(() => (couriers.value ?? []).map((c) => ({ label: c.name, value: c.id })));

const statusCounts = computed(() => {
  const all = orders.value ?? [];
  const count = (status: string) => all.filter((o) => o.status === status).length;
  return {
    total: all.length,
    new: count('new'),
    paid: count('paid'),
    in_progress: count('in_progress'),
    delivered: count('delivered'),
  };
});

const columns: DataTableColumns<Order> = [
  { title: 'ID', key: 'id' },
  {
    title: 'Итого',
    key: 'total',
    render: (row) => `${row.total.toFixed(2)} ₽`,
  },
  {
    title: 'Статус',
    key: 'status',
    render: (row) => h(NTag, { type: orderStatusMeta[row.status].type, size: 'small' }, () => orderStatusMeta[row.status].label),
  },
  { title: 'Оплата', key: 'paymentStatus' },
];

function handleAssign(deliveryId: string) {
  const courierId = assignment[deliveryId];
  if (!courierId) return;
  assignDelivery(deliveryId, courierId);
  delete assignment[deliveryId];
}
</script>

<style scoped>
.dispatcher {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 900px;
}

.dispatcher__muted {
  font-size: 13px;
  color: rgba(128, 128, 128, 0.8);
}

.dispatcher__route {
  flex: 1;
  min-width: 0;
  font-size: 14px;
}

.dispatcher__select {
  width: 200px;
}
</style>
