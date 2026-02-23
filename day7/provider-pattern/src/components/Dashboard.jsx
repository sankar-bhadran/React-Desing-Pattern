import { useUser } from "../hook/useUser";

const Dashboard = () => {
  const { userDetails } = useUser();
  return <div className="h-screen">{userDetails && userDetails.name}</div>;
};

export default Dashboard;
