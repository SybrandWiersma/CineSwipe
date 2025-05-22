import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import { lazy } from "react";
import App from "./pages/App";

const Login = lazy(() => import("./pages/User/Login"));
const Register = lazy(() => import("./pages/User/Register"));
const RequestReset = lazy(() => import("./pages/User/RequestReset"));
const ResetPassword = lazy(() => import("./pages/User/ResetPassword"));

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
          <Route path="/" element={<App />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/request-reset" element={<RequestReset />} />
            <Route path="/reset-password" element={<ResetPassword />} />
          </Route>
      </Routes>
    </Router>
  );
};

export default AppRoutes;
