import { useState } from 'react';
import { observer } from 'mobx-react-lite';
import { useCouriers, useDeliveries, useDeliveryActions, useOrders } from '@/hooks/useDelivery';
import { courierStatusMeta, orderStatusMeta } from '@/helpers/deliveryLabels';
import { Button, Card, Empty, Select, Space, Statistic, Tag } from '@/components/ui';
import type { SelectOption } from '@/components/ui';
import type { OrderStatus } from '@/types/delivery';
import './dispatcherView.css';

export const DispatcherView = observer(function DispatcherView() {
  const { data: orders } = useOrders();
  const { data: couriers } = useCouriers();
  const { data: deliveries } = useDeliveries();
  const { assignDelivery } = useDeliveryActions();

  const [assignment, setAssignment] = useState<Record<string, string>>({});

  const unassigned = deliveries.filter((d) => d.status === 'available');

  function courierActiveCount(courierId: string) {
    return deliveries.filter((d) => d.courierId === courierId && d.status !== 'delivered').length;
  }

  const courierOptions: SelectOption[] = couriers.map((c) => ({ label: c.name, value: c.id }));

  const statusCounts: Record<'total' | OrderStatus, number> = {
    total: orders.length,
    new: 0,
    paid: 0,
    in_progress: 0,
    delivered: 0,
    cancelled: 0,
  };
  for (const order of orders) {
    statusCounts[order.status] += 1;
  }

  function handleAssign(deliveryId: string) {
    const courierId = assignment[deliveryId];
    if (!courierId) return;
    assignDelivery(deliveryId, courierId);
    setAssignment((prev) => {
      const next = { ...prev };
      delete next[deliveryId];
      return next;
    });
  }

  return (
    <div className="dispatcher">
      <Card size="small" title="Сводка">
        <Space size={16} wrap>
          <Statistic label="Всего заказов" value={statusCounts.total} />
          <Statistic label="Новых" value={statusCounts.new} />
          <Statistic label="Оплачено" value={statusCounts.paid} />
          <Statistic label="В пути" value={statusCounts.in_progress} />
          <Statistic label="Доставлено" value={statusCounts.delivered} />
        </Space>
      </Card>

      <Card size="small" title="Курьеры">
        {couriers.length === 0 ? (
          <Empty description="Курьеров нет" />
        ) : (
          <ul className="dispatcher__list">
            {couriers.map((courier) => (
              <li key={courier.id} className="dispatcher__list-item">
                <Space align="center" size={12}>
                  <span>{courier.name}</span>
                  <Tag type={courierStatusMeta[courier.status].type} size="small">
                    {courierStatusMeta[courier.status].label}
                  </Tag>
                  <span className="dispatcher__muted">активных: {courierActiveCount(courier.id)}</span>
                </Space>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Card size="small" title="Неназначенные доставки">
        {unassigned.length === 0 ? (
          <Empty description="Неназначенных доставок нет" />
        ) : (
          <Space vertical size={8}>
            {unassigned.map((delivery) => (
              <Space key={delivery.id} align="center" size={12} className="dispatcher__assign-row">
                <span className="dispatcher__route">
                  {delivery.sender.title} → {delivery.recipient.title}
                </span>
                <Select
                  options={courierOptions}
                  value={assignment[delivery.id] ?? null}
                  onChange={(courierId) => setAssignment((prev) => ({ ...prev, [delivery.id]: courierId }))}
                  placeholder="— Выберите курьера —"
                  size="small"
                  className="dispatcher__select"
                />
                <Button type="primary" size="small" onClick={() => handleAssign(delivery.id)}>
                  Назначить
                </Button>
              </Space>
            ))}
          </Space>
        )}
      </Card>

      <Card size="small" title="Заказы">
        <table className="dispatcher__table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Итого</th>
              <th>Статус</th>
              <th>Оплата</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.total.toFixed(2)} ₽</td>
                <td>
                  <Tag type={orderStatusMeta[order.status].type} size="small">
                    {orderStatusMeta[order.status].label}
                  </Tag>
                </td>
                <td>{order.paymentStatus}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
});
