import type { ReactNode } from 'react';

export type SpinProps = {
  show?: boolean;
  size?: 'small' | 'medium';
  children?: ReactNode;
};

export function Spin({ show = false, size = 'medium', children }: SpinProps) {
  return (
    <div className={`n-spin${show ? ' n-spin--loading' : ''}`}>
      {show && <span className={`n-spin__indicator n-spin__indicator--${size}`} aria-hidden="true" />}
      {children}
    </div>
  );
}
