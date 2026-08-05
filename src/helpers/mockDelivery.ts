import { hashSeed, mulberry32, pick } from '@/helpers/rng';
import { haversineKm } from '@/helpers/geo';
import { Courier } from '@/models/Courier';
import { Customer } from '@/models/Customer';
import { Delivery } from '@/models/Delivery';
import { Order } from '@/models/Order';
import type { BoundingBox } from '@/types/place';
import type { DeliveryAddress, DeliveryType, OrderItem } from '@/types/delivery';

export const MAX_DELIVERIES = 40;
export const DELIVERY_SALT = 'delivery-v1';

const COURIER_NAMES = ['Alex', 'Sam', 'Jordan', 'Casey', 'Riley', 'Taylor', 'Morgan', 'Drew'];

const CUSTOMER_NAMES = ['Mia', 'Noah', 'Liam', 'Olivia', 'Emma', 'Lucas', 'Ava', 'Ethan'];

const STREETS = [
  'Main Street',
  'Elm Avenue',
  'Oak Lane',
  'Market Street',
  'High Street',
  'Park Road',
  'Cedar Court',
  'Sunset Boulevard',
  'River Road',
  'Pine Grove',
];

const ITEM_NAMES = ['Document envelope', 'Pizza box', 'Small parcel', 'Gift box', 'Groceries bag', 'Book', 'Electronics package', 'Flowers'];

const DELIVERY_TYPES: DeliveryType[] = ['food', 'parcel', 'document'];

const CITY_SUFFIX = ['apartment', 'building', 'house', 'office', 'store'];

export type DeliveryDataset = {
  customers: Customer[];
  couriers: Courier[];
  orders: Order[];
  deliveries: Delivery[];
};

function centerOf(bbox: BoundingBox): { latitude: number; longitude: number } {
  return {
    latitude: (bbox.south + bbox.north) / 2,
    longitude: (bbox.west + bbox.east) / 2,
  };
}

function randomAddress(rand: () => number, bbox: BoundingBox): DeliveryAddress {
  return {
    title: `${Math.floor(1 + rand() * 300)} ${pick(rand, STREETS)}, ${pick(rand, CITY_SUFFIX)}`,
    latitude: bbox.south + rand() * (bbox.north - bbox.south),
    longitude: bbox.west + rand() * (bbox.east - bbox.west),
  };
}

export function generateMockDelivery(bbox: BoundingBox): DeliveryDataset {
  const seedInput = [DELIVERY_SALT, bbox.south.toFixed(3), bbox.west.toFixed(3), bbox.north.toFixed(3), bbox.east.toFixed(3)].join(',');
  const rand = mulberry32(hashSeed(seedInput));

  const couriers = COURIER_NAMES.map((name, i) => new Courier({ id: `courier:${i}`, name }));
  const customers = CUSTOMER_NAMES.slice(0, 6).map((name, i) => ({
    name,
    id: `customer:${i}`,
  }));

  const depot = centerOf(bbox);
  const sender: DeliveryAddress = { title: 'Delivery Hub, Depot Street 1', ...depot };

  const lngRange = bbox.east - bbox.west;
  const latRange = bbox.north - bbox.south;
  const density = Math.min(0.5, (lngRange * latRange) / 0.02);
  const count = Math.max(4, Math.floor(MAX_DELIVERIES * Math.min(1, density)));

  const orders: Order[] = [];
  const deliveries: Delivery[] = [];

  for (let i = 0; i < count; i++) {
    const recipient = randomAddress(rand, bbox);
    const customerId = pick(rand, customers).id;
    const itemCount = 1 + Math.floor(rand() * 3);
    const items: OrderItem[] = [];
    for (let j = 0; j < itemCount; j++) {
      items.push({
        name: pick(rand, ITEM_NAMES),
        quantity: 1 + Math.floor(rand() * 3),
        price: Number((5 + rand() * 45).toFixed(2)),
      });
    }
    const total = Number(items.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2));

    const order = new Order({
      id: `order:${i}`,
      customerId,
      items,
      total,
      status: 'new',
      paymentStatus: 'unpaid',
      sender,
      recipient,
    });
    orders.push(order);

    const distanceKm = Number(
      haversineKm({ lat: sender.latitude, lng: sender.longitude }, { lat: recipient.latitude, lng: recipient.longitude }).toFixed(2),
    );
    const type = pick(rand, DELIVERY_TYPES);
    const delivered = rand() < 0.2;
    const assigned = !delivered && rand() < 0.5;
    const courierId = assigned || delivered ? pick(rand, couriers).id : undefined;

    if (assigned) order.status = 'paid';
    if (delivered) {
      order.status = 'delivered';
      order.paymentStatus = 'paid';
    }

    deliveries.push(
      new Delivery({
        id: `delivery:${i}`,
        orderId: order.id,
        courierId,
        type,
        status: delivered ? 'delivered' : assigned ? 'in_transit' : 'available',
        sender,
        recipient,
        distanceKm,
        etaMinutes: Math.max(10, Math.round(distanceKm * 4)),
      }),
    );
  }

  const activeByCourier = new Map<string, number>();
  for (const d of deliveries) {
    if (d.courierId) {
      activeByCourier.set(d.courierId, (activeByCourier.get(d.courierId) ?? 0) + 1);
    }
  }
  for (const c of couriers) {
    c.status = (activeByCourier.get(c.id) ?? 0) > 0 ? 'busy' : 'idle';
  }

  return { customers: customers.map((c) => new Customer(c)), couriers, orders, deliveries };
}
