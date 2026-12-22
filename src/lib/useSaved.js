import { useState } from "react";

export function useSaved(key, fallback, storage = localStorage) {
  const [value, setValue] = useState(() => {
    try {
      return JSON.parse(storage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  });

  const save = (next) => {
    setValue(next);
    try {
      storage.setItem(key, JSON.stringify(next));
    } catch {}
  };

  return [value, save];
}
