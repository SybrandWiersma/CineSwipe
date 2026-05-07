import { BrowserRouter as Router, Navigate, Routes, Route } from "react-router-dom";
import { lazy } from "react";
import PublicRoute from "./PublicRoute";
import UnverifiedOnlyRoute from "./UnverifiedOnlyRoute";
import PrivateRoute from "./PrivateRoute";
import { useAuth } from "../AuthContext";

const AppLayout = lazy(() => import("../pages/AppLayout"));
const Login = lazy(() => import("../pages/User/Login"));
const Register = lazy(() => import("../pages/User/Register"));
const RequestReset = lazy(() => import("../pages/User/RequestReset"));
const ResetPassword = lazy(() => import("../pages/User/ResetPassword"));
const GuestLogin = lazy(() => import("../pages/User/GuestLogin"));
const ResendVerification = lazy(() => import("../pages/User/ResendVerification"));
const VerifyEmail = lazy(() => import("../pages/User/VerifyEmail"));

const GroupOverview = lazy(() => import("../pages/Group/GroupOverview"));
const GroupJoinPage = lazy(() => import("../pages/Group/GroupJoinPage.tsx"));
const GroupCreatePage = lazy(() => import("../pages/Group/GroupCreatePage.tsx"));
const GroupPage = lazy(() => import("../pages/Group/GroupPage.tsx"));
const GroupMembersPage = lazy(() => import("../pages/Group/GroupMembersPage.tsx"));

const Movies = lazy(() => import("../pages/Swipe/Movies"));

const AuthRedirect = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return <div>Loading...</div>;

  return <Navigate to={isAuthenticated ? "/groups" : "/login"} replace />;
};

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<AuthRedirect />} />

          <Route element={<PublicRoute />}>
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route path="request-reset" element={<RequestReset />} />
            <Route path="reset-password" element={<ResetPassword />} />
            <Route path="guest-login" element={<GuestLogin />} />
          </Route>

          <Route path="verify-email" element={<VerifyEmail />} />

          <Route element={<UnverifiedOnlyRoute />}>
            <Route path="resend-verification" element={<ResendVerification />} />
          </Route>

          <Route element={<PrivateRoute />}>
            <Route path="groups" element={<GroupOverview />} />
            <Route path="group-join" element={<GroupJoinPage/>} />
            <Route path="group-create" element={<GroupCreatePage/>} />
            <Route path="group-page/:groepscode" element={<GroupPage />} />
            <Route path="group-page/:groepscode/members" element={<GroupMembersPage />} />

            <Route path="movies" element={<Movies />} />

          </Route>

          <Route path="*" element={<AuthRedirect />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default AppRoutes;
