import type { CourierStatus, DeliveryStatus, OrderStatus } from '@/types/delivery';

export type TagType = 'default' | 'primary' | 'info' | 'warning' | 'success' | 'error';

export type StatusMeta = {
  label: string;
  type: TagType;
};

export const orderStatusMeta: Record<OrderStatus, StatusMeta> = {
  new: { label: 'Новый', type: 'info' },
  paid: { label: 'Оплачен', type: 'primary' },
  in_progress: { label: 'В пути', type: 'warning' },
  delivered: { label: 'Доставлен', type: 'success' },
  cancelled: { label: 'Отменён', type: 'error' },
};

export const deliveryStatusMeta: Record<DeliveryStatus, StatusMeta> = {
  available: { label: 'Свободен', type: 'default' },
  assigned: { label: 'Назначен', type: 'primary' },
  in_transit: { label: 'В пути', type: 'warning' },
  delivered: { label: 'Доставлен', type: 'success' },
};

export const courierStatusMeta: Record<CourierStatus, StatusMeta> = {
  idle: { label: 'Свободен', type: 'success' },
  busy: { label: 'Занят', type: 'warning' },
};
