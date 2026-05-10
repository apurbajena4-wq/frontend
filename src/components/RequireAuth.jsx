import { Navigate, Outlet } from "react-router-dom";

const RequireAuth = ({ allowedRoles }) => {

  const token = localStorage.getItem("token");
  const userStr = localStorage.getItem("user");

  let user = null;

  try {
    user = JSON.parse(userStr);
  } catch {
    user = null;
  }

  // Not logged in
  if (!token || !user) {
    return <Navigate to="/signin" replace />;
  }

  // Role mismatch
  if (allowedRoles && !allowedRoles.includes(user.role)) {

    if (user.role === "admin")
      return <Navigate to="/admin/dashboard" replace />;

    if (user.role === "teacher")
      return <Navigate to="/teacher/dashboard" replace />;

    if (user.role === "student")
      return <Navigate to="/student/dashboard" replace />;

    return <Navigate to="/signin" replace />;
  }

  return <Outlet />;
};

export default RequireAuth;