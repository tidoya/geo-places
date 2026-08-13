import { useState } from 'react';
import { observer } from 'mobx-react-lite';
import { useCouriers, useDeliveries, useDeliveryActions } from '@/hooks/useDelivery';
import { DeliveriesMap, DeliveryCard } from '@/components/delivery';
import { Button, Empty, Space, Tabs, Tag } from '@/components/ui';
import { courierStatusMeta } from '@/helpers/deliveryLabels';
import './courierView.css';

const CURRENT_COURIER_ID = 'courier:0';

type MapMode = 'available' | 'active';

export const CourierView = observer(function CourierView() {
  const { data: couriers } = useCouriers();
  const { data: deliveries } = useDeliveries();
  const { takeDelivery } = useDeliveryActions();

  const [mapMode, setMapMode] = useState<MapMode>('available');

  const me = couriers.find((c) => c.id === CURRENT_COURIER_ID);
  const available = deliveries.filter((d) => d.status === 'available');
  const active = deliveries.filter((d) => d.courierId === CURRENT_COURIER_ID && d.status !== 'delivered');
  const mapDeliveries = mapMode === 'available' ? available : active;

  return (
    <div className="courier">
      <div className="courier__content">
        <div className="courier__header">
          <h2 className="courier__name">{me?.name ?? 'Курьер'}</h2>
          {me && (
            <Tag type={courierStatusMeta[me.status].type} size="small">
              {courierStatusMeta[me.status].label}
            </Tag>
          )}
          <span className="courier__count">Активных доставок: {active.length}</span>
        </div>

        <div className="courier__map">
          <Tabs
            value={mapMode}
            onChange={setMapMode}
            options={[
              { value: 'available', label: 'Доступные' },
              { value: 'active', label: 'Активные' },
            ]}
            className="courier__tabs"
          />
          <DeliveriesMap deliveries={mapDeliveries} />
        </div>
      </div>

      <div className="courier__list">
        <h3 className="courier__section-title">Доступные доставки</h3>
        {available.length === 0 ? (
          <Empty description="Свободных доставок нет" />
        ) : (
          <Space vertical size={8}>
            {available.map((delivery) => (
              <Space key={delivery.id} align="start" size={8}>
                <DeliveryCard delivery={delivery} className="courier__card" />
                <Button type="primary" size="small" onClick={() => takeDelivery(CURRENT_COURIER_ID, delivery.id)}>
                  Взять
                </Button>
              </Space>
            ))}
          </Space>
        )}

        <h3 className="courier__section-title">Мои активные</h3>
        {active.length === 0 ? (
          <Empty description="Активных доставок нет" />
        ) : (
          <Space vertical size={8}>
            {active.map((delivery) => (
              <DeliveryCard key={delivery.id} delivery={delivery} />
            ))}
          </Space>
        )}
      </div>
    </div>
  );
});
