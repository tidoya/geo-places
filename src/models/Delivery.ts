import { BaseModel } from './BaseModel';
import type { DeliveryAddress, DeliveryStatus, DeliveryType } from '@/types/delivery';

export type DeliveryData = {
  id?: string;
  createdAt?: string;
  orderId: string;
  courierId?: string;
  type: DeliveryType;
  status: DeliveryStatus;
  sender: DeliveryAddress;
  recipient: DeliveryAddress;
  distanceKm: number;
  etaMinutes: number;
};

export class Delivery extends BaseModel {
  orderId: string;
  courierId?: string;
  type: DeliveryType;
  status: DeliveryStatus;
  sender: DeliveryAddress;
  recipient: DeliveryAddress;
  distanceKm: number;
  etaMinutes: number;

  constructor(data: Partial<DeliveryData> = {}) {
    super(data);
    this.orderId = data.orderId ?? '';
    this.courierId = data.courierId;
    this.type = data.type ?? 'parcel';
    this.status = data.status ?? 'available';
    this.sender = data.sender ?? { title: '', latitude: 0, longitude: 0 };
    this.recipient = data.recipient ?? { title: '', latitude: 0, longitude: 0 };
    this.distanceKm = data.distanceKm ?? 0;
    this.etaMinutes = data.etaMinutes ?? 0;
  }
}
