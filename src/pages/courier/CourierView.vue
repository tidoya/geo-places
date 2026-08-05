<template>
  <div class="courier">
    <div class="courier__content">
      <div class="courier__header">
        <h2 class="courier__name">{{ me?.name ?? 'Курьер' }}</h2>
        <n-tag v-if="me" :type="courierStatusMeta[me.status].type" size="small">
          {{ courierStatusMeta[me.status].label }}
        </n-tag>
        <span class="courier__count">Активных доставок: {{ active.length }}</span>
      </div>

      <div class="courier__map">
        <n-tabs v-model:value="mapMode" type="segment" size="small" class="courier__tabs">
          <n-tab-pane name="available" tab="Доступные" />
          <n-tab-pane name="active" tab="Активные" />
        </n-tabs>
        <DeliveriesMap :deliveries="mapDeliveries" />
      </div>
    </div>

    <div class="courier__list">
      <h3 class="courier__section-title">Доступные доставки</h3>
      <n-empty v-if="available.length === 0" description="Свободных доставок нет" size="small" />
      <n-space v-else vertical :size="8">
        <n-space v-for="delivery in available" :key="delivery.id" align="start" :size="8">
          <DeliveryCard :delivery="delivery" class="courier__card" />
          <n-button type="primary" size="small" @click="takeDelivery(CURRENT_COURIER_ID, delivery.id)"> Взять </n-button>
        </n-space>
      </n-space>

      <h3 class="courier__section-title">Мои активные</h3>
      <n-empty v-if="active.length === 0" description="Активных доставок нет" size="small" />
      <n-space v-else vertical :size="8">
        <DeliveryCard v-for="delivery in active" :key="delivery.id" :delivery="delivery" />
      </n-space>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { NTag, NTabs, NTabPane, NSpace, NButton, NEmpty } from 'naive-ui';
import { useCouriers, useDeliveries, useDeliveryActions } from '@/composables/useDelivery';
import { DeliveriesMap, DeliveryCard } from '@/components/delivery';
import { courierStatusMeta } from '@/helpers/deliveryLabels';

const CURRENT_COURIER_ID = 'courier:0';

const { data: couriers } = useCouriers();
const { data: deliveries } = useDeliveries();
const { takeDelivery } = useDeliveryActions();

const me = computed(() => couriers.value?.find((c) => c.id === CURRENT_COURIER_ID));
const available = computed(() => (deliveries.value ?? []).filter((d) => d.status === 'available'));
const active = computed(() => (deliveries.value ?? []).filter((d) => d.courierId === CURRENT_COURIER_ID && d.status !== 'delivered'));

const mapMode = ref<'available' | 'active'>('available');
const mapDeliveries = computed(() => (mapMode.value === 'available' ? available.value : active.value));
</script>

<style scoped>
.courier {
  display: flex;
  height: 100%;
  overflow: hidden;
}

.courier__content {
  flex: 1;
  min-width: 0;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.courier__header {
  display: flex;
  align-items: center;
  gap: 16px;
}

.courier__name {
  margin: 0;
  font-size: 18px;
}

.courier__count {
  color: rgba(128, 128, 128, 0.8);
  font-size: 13px;
}

.courier__map {
  flex: 1;
  min-height: 300px;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid rgba(128, 128, 128, 0.25);
  position: relative;
  display: flex;
  flex-direction: column;
}

.courier__tabs {
  position: absolute;
  top: 12px;
  left: 12px;
  z-index: 3;
}

.courier__list {
  width: 360px;
  min-width: 280px;
  padding: 20px;
  border-left: 1px solid rgba(128, 128, 128, 0.25);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.courier__section-title {
  margin: 8px 0 4px;
  font-size: 14px;
}

.courier__card {
  flex: 1;
  min-width: 0;
}
</style>
