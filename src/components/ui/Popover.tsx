import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

export type PopoverProps = {
  trigger: ReactNode;
  content: ReactNode;
};

export function Popover({ trigger, content }: PopoverProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  return (
    <div className="n-popover" ref={rootRef}>
      <div className="n-popover__trigger" onClick={() => setOpen((value) => !value)}>
        {trigger}
      </div>
      {open && <div className="n-popover__panel">{content}</div>}
    </div>
  );
}
