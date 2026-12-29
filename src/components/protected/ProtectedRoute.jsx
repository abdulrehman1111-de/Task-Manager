import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { ROLE_HOME } from "../../features/auth/roles.js";

// UI convenience only. The backend still authorizes every request.
function ProtectedRoute({ role }) {
  const user = useSelector((state) => state.auth.user);

  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== role) return <Navigate to={ROLE_HOME[user.role]} replace />;
  return <Outlet />;
}

export default ProtectedRoute;
