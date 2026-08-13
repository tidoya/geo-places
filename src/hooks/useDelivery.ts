import { useQuery, useQueryClient } from '@tanstack/react-query';
import { toBoundingBox } from '@/helpers/geo';
import { viewportStore } from '@/stores/viewport';
import { assignDelivery, createOrder, deliveryQueryKey, fetchDataset, payOrder, takeDelivery } from '@/services/delivery';
import type { DeliveryDataset } from '@/helpers/mockDelivery';
import type { Courier } from '@/models/Courier';
import type { Delivery } from '@/models/Delivery';
import type { Order } from '@/models/Order';
import type { BoundingBox } from '@/types/place';
import type { CreateOrderPayload } from '@/types/delivery';

function bboxOf(bbox: { center: { lat: number; lng: number }; radiusKm: number }): BoundingBox {
  return toBoundingBox({ center: bbox.center, radiusKm: bbox.radiusKm });
}

function useDeliveryQuery() {
  const client = useQueryClient();
  const bbox = bboxOf(viewportStore);
  return useQuery<DeliveryDataset>({ queryKey: deliveryQueryKey(bbox), queryFn: () => fetchDataset(client, bbox) });
}

export function useOrders(): { data: Order[] } {
  const { data } = useDeliveryQuery();
  return { data: data?.orders ?? [] };
}

export function useCouriers(): { data: Courier[] } {
  const { data } = useDeliveryQuery();
  return { data: data?.couriers ?? [] };
}

export function useDeliveries(): { data: Delivery[] } {
  const { data } = useDeliveryQuery();
  return { data: data?.deliveries ?? [] };
}

export function useDeliveryActions() {
  const client = useQueryClient();
  const base = () => bboxOf(viewportStore);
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
