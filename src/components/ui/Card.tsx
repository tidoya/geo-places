import type { ReactNode } from 'react';

export type CardProps = {
  title?: ReactNode;
  size?: 'small' | 'medium';
  hoverable?: boolean;
  className?: string;
  onClick?: () => void;
  children?: ReactNode;
};

export function Card({ title, size = 'medium', hoverable = false, className = '', onClick, children }: CardProps) {
  const cls = ['n-card', size === 'small' ? 'n-card--small' : '', hoverable ? 'n-card--hoverable' : '', onClick ? 'n-card--clickable' : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={cls} onClick={onClick}>
      {title != null && <div className="n-card__header">{title}</div>}
      <div className="n-card__body">{children}</div>
    </div>
  );
}
