export type OrderStatus = 'new' | 'paid' | 'in_progress' | 'delivered' | 'cancelled';

export type PaymentStatus = 'unpaid' | 'paid';

export type DeliveryStatus = 'available' | 'assigned' | 'in_transit' | 'delivered';

export type CourierStatus = 'idle' | 'busy';

export type DeliveryType = 'food' | 'parcel' | 'document';

export type DeliveryAddress = {
  title: string;
  latitude: number;
  longitude: number;
};

export type OrderItem = {
  name: string;
  quantity: number;
  price: number;
};

export type CreateOrderPayload = {
  items: OrderItem[];
  recipient: DeliveryAddress;
};
