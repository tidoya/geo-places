<template>
  <n-card class="order-form" size="small">
    <form @submit.prevent="submit">
      <n-space vertical :size="12">
        <h3 class="order-form__title">Новый заказ</h3>

        <n-space align="center" :size="8">
          <n-input v-model:value="form.itemName" placeholder="Название позиции" class="order-form__item" />
          <n-input-number v-model:value="form.quantity" :min="1" size="small" class="order-form__sm" />
          <n-input-number v-model:value="form.price" :min="0" :step="0.01" placeholder="Цена" size="small" class="order-form__sm" />
          <n-button type="default" size="small" @click="addItem">Добавить</n-button>
        </n-space>

        <ul v-if="items.length" class="order-form__items">
          <li v-for="(item, i) in items" :key="i">{{ item.name }} × {{ item.quantity }} — {{ (item.price * item.quantity).toFixed(2) }} ₽</li>
        </ul>

        <n-input v-model:value="form.addressTitle" placeholder="Адрес получения" />

        <n-button type="primary" attr-type="submit" :disabled="items.length === 0 || !form.addressTitle.trim()"> Оформить заказ </n-button>
      </n-space>
    </form>
  </n-card>
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import { NCard, NSpace, NInput, NInputNumber, NButton } from 'naive-ui';
import type { CreateOrderPayload } from '@/types/delivery';

const emit = defineEmits<{ submit: [CreateOrderPayload] }>();

const form = reactive({
  itemName: '',
  quantity: 1,
  price: 0,
  addressTitle: '',
});

const items = reactive<{ name: string; quantity: number; price: number }[]>([]);

function addItem() {
  if (!form.itemName.trim()) return;
  items.push({ name: form.itemName.trim(), quantity: form.quantity, price: form.price });
  form.itemName = '';
  form.quantity = 1;
  form.price = 0;
}

function submit() {
  if (items.length === 0 || !form.addressTitle.trim()) return;
  emit('submit', {
    items: [...items],
    recipient: {
      title: form.addressTitle.trim(),
      latitude: 0,
      longitude: 0,
    },
  });
  items.length = 0;
  form.addressTitle = '';
}
</script>

<style scoped>
.order-form {
  width: 100%;
}

.order-form__title {
  margin: 0;
  font-size: 16px;
}

.order-form__item {
  flex: 1;
  min-width: 140px;
}

.order-form__sm {
  width: 90px;
}

.order-form__items {
  margin: 0;
  padding-left: 18px;
  font-size: 13px;
}
</style>
