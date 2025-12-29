import { Navigate } from "react-router-dom";

export default function RoleBasedRoute({ role, children }) {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return user.role === role
    ? children
    : <Navigate to="/login" replace />;
}
