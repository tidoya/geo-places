import { useState } from 'react';
import { Button, Card, Input, InputNumber, Space } from '@/components/ui';
import type { CreateOrderPayload, OrderItem } from '@/types/delivery';
import './orderForm.css';

export type OrderFormProps = {
  onSubmit: (payload: CreateOrderPayload) => void;
};

export function OrderForm({ onSubmit }: OrderFormProps) {
  const [itemName, setItemName] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [price, setPrice] = useState(0);
  const [addressTitle, setAddressTitle] = useState('');
  const [items, setItems] = useState<OrderItem[]>([]);

  function addItem() {
    if (!itemName.trim()) return;
    setItems((prev) => [...prev, { name: itemName.trim(), quantity, price }]);
    setItemName('');
    setQuantity(1);
    setPrice(0);
  }

  function submit() {
    if (items.length === 0 || !addressTitle.trim()) return;
    onSubmit({
      items: [...items],
      recipient: {
        title: addressTitle.trim(),
        latitude: 0,
        longitude: 0,
      },
    });
    setItems([]);
    setAddressTitle('');
  }

  return (
    <Card size="small" className="order-form">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        <Space vertical size={12}>
          <h3 className="order-form__title">Новый заказ</h3>

          <Space align="center" size={8}>
            <Input value={itemName} onValueChange={setItemName} placeholder="Название позиции" className="order-form__item" />
            <InputNumber value={quantity} onValueChange={setQuantity} min={1} className="order-form__sm" />
            <InputNumber value={price} onValueChange={setPrice} min={0} step={0.01} placeholder="Цена" className="order-form__sm" />
            <Button size="small" onClick={addItem}>
              Добавить
            </Button>
          </Space>

          {items.length > 0 && (
            <ul className="order-form__items">
              {items.map((item, index) => (
                <li key={index}>
                  {item.name} × {item.quantity} — {(item.price * item.quantity).toFixed(2)} ₽
                </li>
              ))}
            </ul>
          )}

          <Input value={addressTitle} onValueChange={setAddressTitle} placeholder="Адрес получения" />

          <Button type="primary" attrType="submit" disabled={items.length === 0 || !addressTitle.trim()}>
            Оформить заказ
          </Button>
        </Space>
      </form>
    </Card>
  );
}
