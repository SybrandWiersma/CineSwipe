import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import { lazy, Suspense } from "react";
import App from "../pages/App";

const Register = lazy(() => import("../pages/User/Register"));


const AppRoutes = () => {
  return (
    <Router>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
            <Route path="/" element={<App />}>
                <Route path="*" element={<Register />} />
            </Route>
        </Routes>
      </Suspense>
    </Router>
  );
};

export default AppRoutes;
