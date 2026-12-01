// hooks/useLocalStorage.ts

import { useCallback, useEffect, useState } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(initialValue);
  const [isLoaded, setIsLoaded] = useState(false);

  // Read once on mount (client only).
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) {
        setValue(JSON.parse(raw) as T);
      }
    } catch (error) {
      console.error(`Failed to read "${key}" from localStorage`, error);
    }
    setIsLoaded(true);
  }, [key]);

  // Write only after the initial read, so the default never overwrites saved data.
  useEffect(() => {
    if (!isLoaded) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Failed to write "${key}" to localStorage`, error);
    }
  }, [key, value, isLoaded]);

  const update = useCallback((next: T | ((prev: T) => T)) => {
    setValue((prev) =>
      typeof next === 'function' ? (next as (p: T) => T)(prev) : next
    );
  }, []);

  return [value, update, isLoaded] as const;
}
