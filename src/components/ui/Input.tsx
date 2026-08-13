export type InputProps = {
  value: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  className?: string;
};

export function Input({ value, onValueChange, placeholder, className = '' }: InputProps) {
  return (
    <input
      type="text"
      className={`n-input${className ? ` ${className}` : ''}`}
      value={value}
      placeholder={placeholder}
      onChange={(event) => onValueChange(event.target.value)}
    />
  );
}
