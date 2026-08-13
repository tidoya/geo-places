export type SelectOption = {
  label: string;
  value: string;
};

export type SelectProps = {
  options: SelectOption[];
  value: string | null;
  onChange: (value: string) => void;
  placeholder?: string;
  size?: 'small' | 'medium';
  className?: string;
};

export function Select({ options, value, onChange, placeholder, size = 'medium', className = '' }: SelectProps) {
  return (
    <select
      className={`n-select${size === 'small' ? ' n-select--small' : ''}${className ? ` ${className}` : ''}`}
      value={value ?? ''}
      onChange={(event) => onChange(event.target.value)}
    >
      {placeholder != null && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
