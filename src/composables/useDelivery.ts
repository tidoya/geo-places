import { useQuery, useQueryClient } from '@tanstack/vue-query';
import { computed, toValue } from 'vue';
import { toBoundingBox } from '@/helpers/geo';
import { useViewportStore } from '@/stores/viewport';
import { assignDelivery, createOrder, deliveryQueryKey, fetchDataset, payOrder, takeDelivery } from '@/services/delivery';
import type { DeliveryDataset } from '@/helpers/mockDelivery';
import type { CreateOrderPayload } from '@/types/delivery';

function useBbox() {
  const viewport = useViewportStore();
  return computed(() => toBoundingBox({ center: toValue(viewport.center), radiusKm: toValue(viewport.radiusKm) }));
}

function useDeliveryQuery() {
  const client = useQueryClient();
  const bbox = useBbox();
  const queryKey = computed(() => deliveryQueryKey(toValue(bbox)));
  return useQuery<DeliveryDataset>({ queryKey, queryFn: () => fetchDataset(client, toValue(bbox)) });
}

export function useOrders() {
  const { data } = useDeliveryQuery();
  return { data: computed(() => data.value?.orders ?? []) };
}

export function useCouriers() {
  const { data } = useDeliveryQuery();
  return { data: computed(() => data.value?.couriers ?? []) };
}

export function useDeliveries() {
  const { data } = useDeliveryQuery();
  return { data: computed(() => data.value?.deliveries ?? []) };
}

export function useDeliveryActions() {
  const client = useQueryClient();
  const bbox = useBbox();
  const base = () => toValue(bbox);
  return {
    takeDelivery(courierId: string, deliveryId: string) {
      takeDelivery(client, base(), courierId, deliveryId);
    },
    assignDelivery(deliveryId: string, courierId: string) {
      assignDelivery(client, base(), deliveryId, courierId);
    },
    payOrder(orderId: string) {
      payOrder(client, base(), orderId);
    },
    createOrder(customerId: string, payload: CreateOrderPayload) {
      return createOrder(client, base(), customerId, payload);
    },
  };
}
