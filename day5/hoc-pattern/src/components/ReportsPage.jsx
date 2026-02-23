const ReportsPage = ({ data }) => {
  if (data.permission !== "report") {
    return <div>Access Denied</div>;
  }
  return (
    <div>
      <h1>ReportsPage</h1>
    </div>
  );
};

export default ReportsPage;
