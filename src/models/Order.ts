import { BaseModel } from './BaseModel';
import type { DeliveryAddress, OrderItem, OrderStatus, PaymentStatus } from '@/types/delivery';

export type OrderData = {
  id?: string;
  createdAt?: string;
  customerId: string;
  courierId?: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  sender: DeliveryAddress;
  recipient: DeliveryAddress;
};

export class Order extends BaseModel {
  customerId: string;
  courierId?: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  sender: DeliveryAddress;
  recipient: DeliveryAddress;

  constructor(data: Partial<OrderData> = {}) {
    super(data);
    this.customerId = data.customerId ?? '';
    this.courierId = data.courierId;
    this.items = data.items ?? [];
    this.total = data.total ?? 0;
    this.status = data.status ?? 'new';
    this.paymentStatus = data.paymentStatus ?? 'unpaid';
    this.sender = data.sender ?? { title: '', latitude: 0, longitude: 0 };
    this.recipient = data.recipient ?? { title: '', latitude: 0, longitude: 0 };
  }
}
