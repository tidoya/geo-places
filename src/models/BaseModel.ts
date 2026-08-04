export abstract class BaseModel {
  id: string;
  createdAt: string;

  constructor(data: { id?: string; createdAt?: string } = {}) {
    this.id = data.id ?? '';
    this.createdAt = data.createdAt ?? new Date().toISOString();
  }
}
