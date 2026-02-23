import { useEffect, useState } from "react";
import Filter from "./Filter";
import { useDebounce } from "../../hooks/useDebounce";

const Main = () => {
  const [text, setText] = useState("");
  const debounceText = useDebounce(text, 600);

  useEffect(() => {
    console.log("API CALLING", debounceText);
  }, [debounceText]);

  return (
    <div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="">Search User</label>
        <input
          value={text}
          type="text"
          className="border-2 border-white-100"
          onChange={(e) => setText(e.target.value)}
        />
      </div>
      <Filter />
    </div>
  );
};

export default Main;
