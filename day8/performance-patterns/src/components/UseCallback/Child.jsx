import { memo } from "react";

const Child = memo(function Child({ click }) {
  console.log("Child render");
  return (
    <div>
      <button onClick={click}>Click</button>
    </div>
  );
});

export default Child;
