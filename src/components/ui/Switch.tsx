import type { ReactNode } from 'react';

export type SwitchProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  checkedIcon?: ReactNode;
  uncheckedIcon?: ReactNode;
};

export function Switch({ checked, onChange, checkedIcon, uncheckedIcon }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      className={`n-switch${checked ? ' n-switch--checked' : ''}`}
      onClick={() => onChange(!checked)}
    >
      <span className="n-switch__rail">
        <span className="n-switch__icon n-switch__icon--checked">{checkedIcon}</span>
        <span className="n-switch__icon n-switch__icon--unchecked">{uncheckedIcon}</span>
        <span className="n-switch__handle" />
      </span>
    </button>
  );
}
