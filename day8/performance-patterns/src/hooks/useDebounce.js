import { useEffect, useState } from "react";

export function useDebounce(value, delay = 500) {
  const [debounceText, setDebounceText] = useState("");

  useEffect(() => {
    const id = setTimeout(() => {
      setDebounceText(value);
    }, delay);
    return () => clearTimeout(id);
  }, [delay, value]);

  return debounceText;
}
