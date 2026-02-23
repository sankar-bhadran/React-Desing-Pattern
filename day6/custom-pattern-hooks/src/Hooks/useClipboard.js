import { useState } from "react";

export function useClipboard() {
  const [copied, setCopied] = useState(false);

  const copyText = async (textToCopy) => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
      }, 1000);
    } catch (error) {
      console.log(error.message);
    }
  };

  return { copied, copyText };
}
