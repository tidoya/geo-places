import type { ReactNode } from 'react';

export type DescriptionsItem = {
  label: string;
  value: ReactNode;
  key?: string | number;
};

export type DescriptionsProps = {
  title?: string;
  items: DescriptionsItem[];
};

export function Descriptions({ title, items }: DescriptionsProps) {
  return (
    <div className="n-descriptions">
      {title && <div className="n-descriptions__title">{title}</div>}
      <dl className="n-descriptions__list">
        {items.map((item) => (
          <div className="n-descriptions__row" key={item.key ?? item.label}>
            <dt className="n-descriptions__label">{item.label}</dt>
            <dd className="n-descriptions__value">{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
