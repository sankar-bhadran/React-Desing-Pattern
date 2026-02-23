import { useState } from "react";

const ControlledForm = () => {
  const [userDetails, setUserDetails] = useState({
    username: "",
    email: "",
    phonenumber: "",
  });

  const handleChange = (e) => {
    setUserDetails({ ...userDetails, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!userDetails.username.trim()) {
      alert("Username invalid");
    }

    if (!userDetails.email.includes("@")) {
      alert("email is invalid");
    }

    if (!userDetails.phonenumber.trim()) {
      alert("phonenumber invalid");
    }

    console.log("Form submitted", userDetails);
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="space-y-1.5">
          <h2>ControlledForm</h2>
          <div className="flex gap-1.5">
            <label>Name</label>
            <input
              className="border-1 border-black"
              type="text"
              name="username"
              id="username"
              onChange={(e) => handleChange(e)}
            />
          </div>
          <div className="flex gap-1.5">
            <label>Email</label>
            <input
              className="border-1 border-black"
              type="text"
              name="email"
              id="email"
              onChange={(e) => handleChange(e)}
            />
          </div>
          <div className="flex gap-1.5">
            <label>PhoneNumber</label>
            <input
              className="border-1 border-black"
              type="number"
              name="phonenumber"
              id="phonenumber"
              onChange={(e) => handleChange(e)}
            />
          </div>
          <button className="bg-amber-300 p-1.5 text-amber-50" type="submit">
            Submit
          </button>
        </div>
      </form>
    </>
  );
};

export default ControlledForm;
