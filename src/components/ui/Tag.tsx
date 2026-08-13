import type { ReactNode } from 'react';
import type { TagType } from '@/helpers/deliveryLabels';

export type TagProps = {
  type?: TagType;
  size?: 'small' | 'medium';
  children?: ReactNode;
};

export function Tag({ type = 'default', size = 'medium', children }: TagProps) {
  return <span className={`n-tag n-tag--${type}${size === 'small' ? ' n-tag--small' : ''}`}>{children}</span>;
}
