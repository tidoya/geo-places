export type InputNumberProps = {
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  step?: number;
  placeholder?: string;
  className?: string;
};

export function InputNumber({ value, onValueChange, min, step, placeholder, className = '' }: InputNumberProps) {
  return (
    <input
      type="number"
      className={`n-input n-input--number${className ? ` ${className}` : ''}`}
      value={Number.isNaN(value) ? '' : value}
      min={min}
      step={step}
      placeholder={placeholder}
      onChange={(event) => {
        const parsed = event.target.valueAsNumber;
        onValueChange(Number.isNaN(parsed) ? 0 : parsed);
      }}
    />
  );
}
