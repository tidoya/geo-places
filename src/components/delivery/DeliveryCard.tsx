import { Card, Space, Tag } from '@/components/ui';
import { deliveryStatusMeta } from '@/helpers/deliveryLabels';
import type { Delivery } from '@/models/Delivery';
import './deliveryCard.css';

export type DeliveryCardProps = {
  delivery: Delivery;
  className?: string;
};

export function DeliveryCard({ delivery, className = '' }: DeliveryCardProps) {
  return (
    <Card size="small" className={`delivery-card${className ? ` ${className}` : ''}`}>
      <Space vertical size="small">
        <Space justify="space-between" align="center">
          <span className="delivery-card__id">{delivery.id}</span>
          <Tag type={deliveryStatusMeta[delivery.status].type} size="small">
            {deliveryStatusMeta[delivery.status].label}
          </Tag>
        </Space>
        <p className="delivery-card__route">
          {delivery.sender.title} → {delivery.recipient.title}
        </p>
        <Space justify="space-between" align="center" size={12}>
          <span>{delivery.distanceKm} км</span>
          <span>~{delivery.etaMinutes} мин</span>
          <span>{delivery.type}</span>
        </Space>
      </Space>
    </Card>
  );
}
