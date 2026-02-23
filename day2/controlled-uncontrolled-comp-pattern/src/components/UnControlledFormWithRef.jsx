import { useRef} from "react";

const UnControlledFormWithRef = () => {
  const nameRef = useRef();
  const emailRef = useRef();
  const phoneNumberRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = nameRef.current.value;
    const email = emailRef.current.value;
    const phoneNumber = phoneNumberRef.current.value;
    if (!name) {
      nameRef.current.focus();
      return;
    }
    if (!phoneNumber) {
      phoneNumberRef.current.focus();
      return;
    }
    if (!email) {
      emailRef.current.focus();
      return;
    }

    console.log({ name, email, phoneNumber });
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="space-y-1.5">
          <h2>UnControlledFormWithRef</h2>
          <div className="flex gap-1.5">
            <label>Name</label>
            <input
              className="border-1 border-black"
              type="text"
              name="username"
              id="username"
              ref={nameRef}
            />
          </div>
          <div className="flex gap-1.5">
            <label>Email</label>
            <input
              className="border-1 border-black"
              type="text"
              name="email"
              id="email"
              ref={emailRef}
            />
          </div>
          <div className="flex gap-1.5">
            <label>PhoneNumber</label>
            <input
              className="border-1 border-black"
              type="number"
              name="phonenumber"
              id="phonenumber"
              ref={phoneNumberRef}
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

export default UnControlledFormWithRef;
