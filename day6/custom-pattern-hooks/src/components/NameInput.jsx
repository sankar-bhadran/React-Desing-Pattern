import { useLocalStroage } from "../Hooks/useLocalStroage";

const NameInput = () => {
  const [getValue, setLocalValue] = useLocalStroage("textValue", "");

  const handleText = (e) => {
    setLocalValue(e.target.value);
  };

  return (
    <>
      <label htmlFor="">Input</label>
      <input
        type="text"
        placeholder="Add anything"
        onChange={(e) => handleText(e)}
      />
      <h1>{getValue}</h1>
    </>
  );
};

export default NameInput;
