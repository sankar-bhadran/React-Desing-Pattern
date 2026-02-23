const AdminPanel = ({ data }) => {
  if (data.permission !== "admin") {
    return <div>Access Denied</div>;
  }
  return (
    <div>
      <h1>AdminPanel</h1>
    </div>
  );
};

export default AdminPanel;
