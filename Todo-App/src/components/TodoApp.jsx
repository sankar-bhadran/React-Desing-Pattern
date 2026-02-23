import React, { useState } from "react";

const TodoApp = () => {
  const [city, setCity] = useState(["Mumbai", "Lodon", "Delhi"]);
  const [cityName, setCityName] = useState("");
  const [message, setMessage] = useState("");

  const handleAdd = () => {
    if (!cityName.trim()) {
      alert("Add a city name");
    }

    setCity([...city, cityName]);
    setCityName("");
  };

  const handleSearch = () => {
    if (!cityName.trim()) {
      setMessage("Please enter a city name");
      return;
    }

    if (city.includes(cityName)) {
      setMessage(`✔ ${cityName}`);
    } else {
      setMessage("❌ No such place is available");
    }
  };
  const handleCity = (e) => {
    const value = e.target.value;
    setCityName(value);

    if (value === "") {
      setMessage("");
    }
  };
  return (
    <div className="flex justify-center m-12 gap-2.5">
      <div className="">
        <div className="flex gap-2.5">
          <input
            type="text"
            className="border-2 border-b-black p-2 rounded-2xl"
            placeholder="search"
            onChange={(e) => handleCity(e)}
            value={cityName}
          />
          <button
            className="bg-amber-400 p-2.5 rounded-xl"
            onClick={handleSearch}
          >
            Search
          </button>
          <button className="bg-amber-400 p-2.5 rounded-xl" onClick={handleAdd}>
            Add
          </button>
        </div>

        <div className="ml-9 mt-6">
          <div className="ml-9 mt-6">
            {message ? (
              <h3>{message}</h3>
            ) : (
              <ol>
                {city.map((val, index) => (
                  <li key={index}>{val}</li>
                ))}
              </ol>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TodoApp;
