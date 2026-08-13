import { useMemo, useState } from 'react';
import { observer } from 'mobx-react-lite';
import { useCouriers, useDeliveries, useDeliveryActions, useOrders } from '@/hooks/useDelivery';
import { DeliveriesMap, OrderCard, OrderDetails, OrderForm } from '@/components/delivery';
import { Empty } from '@/components/ui';
import type { CreateOrderPayload } from '@/types/delivery';
import './customerView.css';

const CURRENT_CUSTOMER_ID = 'customer:0';

export const CustomerView = observer(function CustomerView() {
  const { data: orders } = useOrders();
  const { data: couriers } = useCouriers();
  const { data: deliveries } = useDeliveries();
  const { payOrder, createOrder } = useDeliveryActions();

  const [selectedId, setSelectedId] = useState<string | null>(null);

  const myOrders = useMemo(() => orders.filter((o) => o.customerId === CURRENT_CUSTOMER_ID), [orders]);
  const selectedOrder = myOrders.find((o) => o.id === selectedId) ?? null;
  const activeDelivery = deliveries.find((d) => d.orderId === selectedOrder?.id && (d.status === 'assigned' || d.status === 'in_transit'));
  const activeDeliveries = useMemo(() => (activeDelivery ? [activeDelivery] : []), [activeDelivery]);

  function handleSubmit(payload: CreateOrderPayload) {
    const order = createOrder(CURRENT_CUSTOMER_ID, payload);
    setSelectedId(order.id);
  }

  return (
    <div className="customer">
      <div className="customer__sidebar">
        <div className="customer__sidebar-inner">
          <h2 className="customer__heading">Мои заказы</h2>

          {myOrders.length === 0 ? (
            <Empty description="Заказов пока нет" />
          ) : (
            <ul className="customer__list">
              {myOrders.map((order) => (
                <li key={order.id}>
                  <OrderCard order={order} active={order.id === selectedId} onSelect={setSelectedId} />
                </li>
              ))}
            </ul>
          )}

          <OrderForm onSubmit={handleSubmit} />
        </div>
      </div>

      <div className="customer__content">
        {!selectedOrder ? (
          <Empty description="Выберите заказ" />
        ) : (
          <>
            <OrderDetails order={selectedOrder} couriers={couriers} deliveries={deliveries} onPay={(id) => payOrder(id)} />
            {activeDelivery && (
              <div className="customer__track">
                <DeliveriesMap deliveries={activeDeliveries} />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
});
