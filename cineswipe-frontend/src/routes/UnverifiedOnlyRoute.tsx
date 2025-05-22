import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../AuthContext";

const UnverifiedOnlyRoute = () => {
  const { isAuthenticated, isVerified } = useAuth();

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (isVerified) return <Navigate to="/groups" replace />; // block verified users

  return <Outlet />;
};

export default UnverifiedOnlyRoute;