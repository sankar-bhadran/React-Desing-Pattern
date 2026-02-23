import { useCallback, useState } from "react";
import Child from "./Child";
const ExampleUseCallback = () => {
  const [count, setCount] = useState(0);
  const handleClick = useCallback(() => {
    console.log("Hello world");
  }, []);
  return (
    <div>
      <span>{count}</span>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>
      <Child onClick={handleClick} />
    </div>
  );
};

export default ExampleUseCallback;
