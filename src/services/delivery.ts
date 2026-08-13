import type { QueryClient } from '@tanstack/react-query';
import { generateMockDelivery, type DeliveryDataset } from '@/helpers/mockDelivery';
import { Courier } from '@/models/Courier';
import { Delivery } from '@/models/Delivery';
import { Order } from '@/models/Order';
import type { BoundingBox } from '@/types/place';
import type { CreateOrderPayload } from '@/types/delivery';

export const deliveryQueryKey = (bbox: BoundingBox) =>
  ['delivery', [bbox.south, bbox.west, bbox.north, bbox.east].map((v) => v.toFixed(3)).join(',')] as const;

function writeDataset(client: QueryClient, bbox: BoundingBox, dataset: DeliveryDataset) {
  client.setQueryData(deliveryQueryKey(bbox), dataset);
}

export function fetchDataset(client: QueryClient, bbox: BoundingBox): DeliveryDataset {
  const key = deliveryQueryKey(bbox);
  const cached = client.getQueryData<DeliveryDataset>(key);
  if (cached) return cached;
  const generated = generateMockDelivery(bbox);
  writeDataset(client, bbox, generated);
  return generated;
}

export function fetchOrders(client: QueryClient, bbox: BoundingBox) {
  return fetchDataset(client, bbox).orders;
}

export function fetchCouriers(client: QueryClient, bbox: BoundingBox) {
  return fetchDataset(client, bbox).couriers;
}

export function fetchDeliveries(client: QueryClient, bbox: BoundingBox) {
  return fetchDataset(client, bbox).deliveries;
}

export function takeDelivery(client: QueryClient, bbox: BoundingBox, courierId: string, deliveryId: string) {
  const dataset = fetchDataset(client, bbox);
  const delivery = dataset.deliveries.find((d) => d.id === deliveryId);
  if (!delivery) return;
  const order = dataset.orders.find((o) => o.id === delivery.orderId);
  writeDataset(client, bbox, {
    ...dataset,
    couriers: dataset.couriers.map((c) => (c.id === courierId ? new Courier({ ...c, status: 'busy' }) : c)),
    orders: dataset.orders.map((o) => (order && o.id === order.id ? new Order({ ...o, status: 'in_progress', courierId }) : o)),
    deliveries: dataset.deliveries.map((d) => (d.id === deliveryId ? new Delivery({ ...d, courierId, status: 'in_transit' }) : d)),
  });
}

export function assignDelivery(client: QueryClient, bbox: BoundingBox, deliveryId: string, courierId: string) {
  takeDelivery(client, bbox, courierId, deliveryId);
}

export function payOrder(client: QueryClient, bbox: BoundingBox, orderId: string) {
  const dataset = fetchDataset(client, bbox);
  writeDataset(client, bbox, {
    ...dataset,
    orders: dataset.orders.map((o) =>
      o.id === orderId
        ? new Order({
            ...o,
            paymentStatus: 'paid',
            status: o.status === 'new' ? 'paid' : o.status,
          })
        : o,
    ),
  });
}

export function createOrder(client: QueryClient, bbox: BoundingBox, customerId: string, payload: CreateOrderPayload): Order {
  const dataset = fetchDataset(client, bbox);
  const id = `order:${Date.now()}`;
  const deliveryId = `delivery:${Date.now()}`;
  const sender = {
    title: 'Delivery Hub',
    latitude: (bbox.south + bbox.north) / 2,
    longitude: (bbox.west + bbox.east) / 2,
  };
  const total = Number(payload.items.reduce((sum, it) => sum + it.price * it.quantity, 0).toFixed(2));

  const order = new Order({
    id,
    customerId,
    items: payload.items,
    total,
    status: 'new',
    paymentStatus: 'unpaid',
    sender,
    recipient: payload.recipient,
  });
  const delivery = new Delivery({
    id: deliveryId,
    orderId: id,
    type: 'parcel',
    status: 'available',
    sender,
    recipient: payload.recipient,
    distanceKm: 1,
    etaMinutes: 20,
  });

  writeDataset(client, bbox, {
    ...dataset,
    orders: [...dataset.orders, order],
    deliveries: [...dataset.deliveries, delivery],
  });
  return order;
}
