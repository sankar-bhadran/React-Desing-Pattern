import { withUserDataAndPermissions } from "./Hoc/withUserDataAndPermissions";
import Profile from "./Profile";
import AdminPanel from "./AdminPanel";
import ReportsPage from "./ReportsPage";

const ProfileWithData = withUserDataAndPermissions(Profile);
const AdminPanelWithData = withUserDataAndPermissions(AdminPanel);
const ReportsPageWithData = withUserDataAndPermissions(ReportsPage);

const MainwithHoc = () => {
  return (
    <>
      <ProfileWithData />
      <AdminPanelWithData />
      <ReportsPageWithData />
    </>
  );
};

export default MainwithHoc;
