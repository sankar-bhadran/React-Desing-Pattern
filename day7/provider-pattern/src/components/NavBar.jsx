import { useUser } from "../hook/useUser";

const NavBar = () => {
  const { checkUserAuthentication, isAuthenticated } = useUser();
  return (
    <nav className="flex p-2 bg-blue-950 text-2xl text-white justify-between w-[100%]">
      NavBar
      <button onClick={checkUserAuthentication}>
        {isAuthenticated ? "Logout" : "Login"}
      </button>
    </nav>
  );
};

export default NavBar;
