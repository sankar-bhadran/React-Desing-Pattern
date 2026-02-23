const userDetails = {
  name: "Sankar",
  permission: "user",
};

export const withUserDataAndPermissions = (WrappedComponent) => {
  return function WithUserDataAndPermissionsComponent() {
    return <WrappedComponent data={userDetails} />;
  };
};

export default withUserDataAndPermissions;
