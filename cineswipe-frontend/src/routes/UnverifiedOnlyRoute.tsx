import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../AuthContext";

const UnverifiedOnlyRoute = () => {
  const { isAuthenticated, isVerified, loading } = useAuth();
  if (loading) { return <div>Loading...</div>; }
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (isVerified) return <Navigate to="/groups" replace />;

  return <Outlet />;
};

export default UnverifiedOnlyRoute;