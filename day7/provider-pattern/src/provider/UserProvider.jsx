import { useEffect, useState } from "react";
import { UserContext } from "../context";

const UserProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticates] = useState(false);
  const [userDetails, setUserDetails] = useState(null);

  const checkUserAuthentication = () => {
    setIsAuthenticates((prev) => !prev);
    setUserDetails({ name: "sankar", age: "20" });
  };

  useEffect(() => {
    if (!isAuthenticated) {
      setUserDetails(null);
    }
  }, [isAuthenticated]);

  return (
    <div>
      <UserContext
        value={{ userDetails, checkUserAuthentication, isAuthenticated }}
      >
        {children}
      </UserContext>
    </div>
  );
};

export default UserProvider;
