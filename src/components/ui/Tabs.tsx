export type TabsOption<T extends string> = {
  value: T;
  label: string;
};

export type TabsProps<T extends string> = {
  value: T;
  onChange: (value: T) => void;
  options: TabsOption<T>[];
  className?: string;
};

export function Tabs<T extends string>({ value, onChange, options, className = '' }: TabsProps<T>) {
  return (
    <div className={`n-tabs${className ? ` ${className}` : ''}`} role="tablist">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="tab"
          aria-selected={option.value === value}
          className={`n-tabs__tab${option.value === value ? ' n-tabs__tab--active' : ''}`}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
