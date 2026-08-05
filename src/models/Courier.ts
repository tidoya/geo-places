import { BaseModel } from './BaseModel';
import type { CourierStatus } from '@/types/delivery';

export type CourierData = {
  id?: string;
  createdAt?: string;
  name: string;
  status: CourierStatus;
};

export class Courier extends BaseModel {
  name: string;
  status: CourierStatus;

  constructor(data: Partial<CourierData> = {}) {
    super(data);
    this.name = data.name ?? '';
    this.status = data.status ?? 'idle';
  }
}
