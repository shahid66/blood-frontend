export const getDashboardRoute = (
  role
) => {
  switch (role) {
    case "admin":
      return "/dashboard/admin";

    case "volunteer":
      return "/dashboard/volunteer";

    case "donor":
      return "/dashboard/donor";

    default:
      return "/";
  }
};