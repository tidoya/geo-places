import { BaseModel } from './BaseModel';

export type CustomerData = {
  id?: string;
  createdAt?: string;
  name: string;
  phone: string;
  email: string;
};

export class Customer extends BaseModel {
  name: string;
  phone: string;
  email: string;

  constructor(data: Partial<CustomerData> = {}) {
    super(data);
    this.name = data.name ?? '';
    this.phone = data.phone ?? '';
    this.email = data.email ?? '';
  }
}
