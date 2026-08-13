import type { CSSProperties, ReactNode } from 'react';

export type SpaceSize = number | 'small' | 'medium' | 'large';

const SIZE_MAP: Record<string, number> = { small: 8, medium: 12, large: 16 };

export type SpaceProps = {
  vertical?: boolean;
  size?: SpaceSize;
  align?: CSSProperties['alignItems'];
  justify?: CSSProperties['justifyContent'];
  wrap?: boolean;
  className?: string;
  children?: ReactNode;
};

export function Space({ vertical = false, size = 'medium', align, justify, wrap = false, className = '', children }: SpaceProps) {
  const gap = typeof size === 'number' ? size : (SIZE_MAP[size] ?? 12);
  const cls = ['n-space', vertical ? 'n-space--vertical' : '', className].filter(Boolean).join(' ');
  const style: CSSProperties = { gap, alignItems: align, justifyContent: justify, flexWrap: wrap ? 'wrap' : undefined };

  return (
    <div className={cls} style={style}>
      {children}
    </div>
  );
}
