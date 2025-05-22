import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import { lazy } from "react";
import App from "./pages/App";

const Register = lazy(() => import("./pages/User/Register"));

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
          <Route path="/" element={<App />}>
              <Route path="/register" element={<Register />} />
          </Route>
      </Routes>
    </Router>
  );
};

export default AppRoutes;
