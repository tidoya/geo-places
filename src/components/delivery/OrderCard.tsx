import { Card, Space, Tag } from '@/components/ui';
import { orderStatusMeta } from '@/helpers/deliveryLabels';
import type { Order } from '@/models/Order';
import './orderCard.css';

export type OrderCardProps = {
  order: Order;
  active?: boolean;
  onSelect: (orderId: string) => void;
};

export function OrderCard({ order, active = false, onSelect }: OrderCardProps) {
  return (
    <Card size="small" hoverable className={`order-card${active ? ' order-card--active' : ''}`} onClick={() => onSelect(order.id)}>
      <Space vertical size="small">
        <Space justify="space-between" align="center">
          <span className="order-card__id">{order.id}</span>
          <span className="order-card__date">{new Date(order.createdAt).toLocaleDateString()}</span>
        </Space>
        <Space justify="space-between" align="center">
          <Tag type={orderStatusMeta[order.status].type} size="small">
            {orderStatusMeta[order.status].label}
          </Tag>
          <span className="order-card__payment">{order.paymentStatus}</span>
          <span className="order-card__total">{order.total.toFixed(2)} ₽</span>
        </Space>
        <span className="order-card__items">{order.items.map((i) => i.name).join(', ')}</span>
      </Space>
    </Card>
  );
}
