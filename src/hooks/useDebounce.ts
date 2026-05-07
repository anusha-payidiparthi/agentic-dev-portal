/**
 * Custom hook for debouncing values
 */

import { useEffect, useState } from 'react';

/**
 * Debounce a value with a delay
 * @param value - The value to debounce
 * @param delayMs - Delay in milliseconds (default: 300)
 * @returns Object with debouncedValue and isDebouncing flag
 */
export function useDebounce<T>(value: T, delayMs: number = 300) {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  const [isDebouncing, setIsDebouncing] = useState(false);

  useEffect(() => {
    setIsDebouncing(true);

    const handler = setTimeout(() => {
      setDebouncedValue(value);
      setIsDebouncing(false);
    }, delayMs);

    return () => clearTimeout(handler);
  }, [value, delayMs]);

  return { debouncedValue, isDebouncing };
}
