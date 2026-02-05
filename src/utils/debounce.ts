export function debounce<T extends (...args: unknown[]) => void>(
  fn: T,
  delay: number = 500,
) {
  let timeout: number;

  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}
