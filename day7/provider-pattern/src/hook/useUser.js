import { useContext } from "react";
import { UserContext } from "../context";

const useUser = () => {
  const { userDetails, checkUserAuthentication, isAuthenticated } =
    useContext(UserContext);

  return { userDetails, checkUserAuthentication, isAuthenticated };
};

export { useUser };
