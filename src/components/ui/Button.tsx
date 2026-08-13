import type { ReactNode } from 'react';

export type ButtonProps = {
  type?: 'default' | 'primary';
  size?: 'small' | 'medium' | 'large';
  quaternary?: boolean;
  circle?: boolean;
  disabled?: boolean;
  attrType?: 'button' | 'submit';
  ariaLabel?: string;
  className?: string;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  children?: ReactNode;
};

export function Button({
  type = 'default',
  size = 'medium',
  quaternary = false,
  circle = false,
  disabled = false,
  attrType = 'button',
  ariaLabel,
  className = '',
  onClick,
  children,
}: ButtonProps) {
  const cls = [
    'n-button',
    `n-button--${type}`,
    `n-button--${size}`,
    quaternary ? 'n-button--quaternary' : '',
    circle ? 'n-button--circle' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={attrType} className={cls} disabled={disabled} aria-label={ariaLabel} onClick={onClick}>
      {children}
    </button>
  );
}
