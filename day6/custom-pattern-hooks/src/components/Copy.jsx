import { useClipboard } from "../Hooks/useClipboard";

const Copy = () => {
  const { copied, copyText } = useClipboard();

  return (
    <>
      <p>Referral Code: ABC123</p>

      <button onClick={() => copyText("ABC123")}>
        {copied ? "Copied!" : "Copy"}
      </button>
    </>
  );
};

export default Copy;
