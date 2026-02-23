import { useEffect, useState } from "react";

export function useLocalStroage(key, initialValue) {
  const storedValue = localStorage.getItem(key);
  const [getValue, setGetValue] = useState(
    storedValue !== null ? storedValue : initialValue,
  );

  useEffect(() => {
    localStorage.setItem(key, getValue);
  }, [key, getValue]);

  return [getValue, setGetValue];
}
