import { Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";
import Charities from "./pages/Charities";
import AdminLogin from "./pages/Admin/AdminLogin";
import AddCharity from "./pages/Admin/AddCharity";
import ManageCharities from "./pages/Admin/ManageCharities";

const App = () => {
  const location = useLocation();

  const hideNavbar =
    location.pathname === "/login" ||
    location.pathname === "/signup" ||
    location.pathname === "/charities" ||
    location.pathname === "/dashboard" ||
    location.pathname.startsWith("/admin");

  return (
    <div>
      {!hideNavbar && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/charities" element={<Charities />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route path="/admin" element={<AdminLogin />} />

        <Route
          path="/admin/add-charity"
          element={
            <AdminRoute>
              <AddCharity />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/manage-charities"
          element={
            <AdminRoute>
              <ManageCharities />
            </AdminRoute>
          }
        />
      </Routes>
    </div>
  );
};

export default App;