import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../AuthContext";

const PublicRoute = () => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  return isAuthenticated ? <Navigate to="/groups" replace /> : <Outlet />;
};

export default PublicRoute;