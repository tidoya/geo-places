type AnyFunction = (...args: unknown[]) => void;

export interface DebouncedFunction<F extends AnyFunction> {
  (...args: Parameters<F>): void;
  cancel: () => void;
}

export function debounce<F extends AnyFunction>(fn: F, delayMs: number): DebouncedFunction<F> {
  let timer: ReturnType<typeof setTimeout> | null = null;

  const debounced = ((...args: Parameters<F>) => {
    if (timer !== null) clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delayMs);
  }) as DebouncedFunction<F>;

  debounced.cancel = () => {
    if (timer !== null) clearTimeout(timer);
    timer = null;
  };

  return debounced;
}
