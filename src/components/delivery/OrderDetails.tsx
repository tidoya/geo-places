import { Button, Card, Descriptions, Space, Tag } from '@/components/ui';
import { deliveryStatusMeta, orderStatusMeta } from '@/helpers/deliveryLabels';
import type { Courier } from '@/models/Courier';
import type { Delivery } from '@/models/Delivery';
import type { Order } from '@/models/Order';
import './orderDetails.css';

export type OrderDetailsProps = {
  order: Order;
  couriers: Courier[];
  deliveries: Delivery[];
  onPay: (orderId: string) => void;
};

export function OrderDetails({ order, couriers, deliveries, onPay }: OrderDetailsProps) {
  const delivery = deliveries.find((d) => d.orderId === order.id);
  const courier = couriers.find((c) => c.id === (delivery?.courierId ?? order.courierId));

  return (
    <Card size="small" className="order-details">
      <Space vertical size={16}>
        <Space justify="space-between" align="center">
          <h2 className="order-details__id">{order.id}</h2>
          <Tag type={orderStatusMeta[order.status].type}>{orderStatusMeta[order.status].label}</Tag>
        </Space>

        <Descriptions
          title="Адреса"
          items={[
            { label: 'Отправка', value: order.sender.title },
            { label: 'Получение', value: order.recipient.title },
          ]}
        />

        <Descriptions
          title="Содержимое"
          items={[
            ...order.items.map((item, index) => ({
              label: item.name,
              value: `${item.quantity} × ${(item.price * item.quantity).toFixed(2)} ₽`,
              key: index,
            })),
            { label: 'Итого', value: `${order.total.toFixed(2)} ₽`, key: 'total' },
          ]}
        />

        <Descriptions
          title="Доставка"
          items={[
            {
              label: 'Статус',
              value: delivery ? (
                <>
                  <Tag type={deliveryStatusMeta[delivery.status].type} size="small">
                    {deliveryStatusMeta[delivery.status].label}
                  </Tag>
                  <span>
                    {' '}
                    · {delivery.type} · {delivery.distanceKm} км
                  </span>
                </>
              ) : (
                'Доставка ещё не создана.'
              ),
            },
            { label: 'Курьер', value: courier?.name ?? order.courierId ?? 'не назначен' },
          ]}
        />

        {order.paymentStatus === 'unpaid' && (
          <Button type="primary" onClick={() => onPay(order.id)}>
            Оплатить {order.total.toFixed(2)} ₽
          </Button>
        )}
      </Space>
    </Card>
  );
}
