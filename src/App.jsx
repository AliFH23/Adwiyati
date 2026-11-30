import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

// Public Pages
import Home from "./Pages/public/Home";
import Login from "./Pages/public/Login";
import Register from "./Pages/public/Register";

// User Pages
import Dashboard from "./Pages/user/Dashboard";
import AddMedicine from "./Pages/user/AddMedicine";
import Profile from "./Pages/user/Profile";
import Contact from "./Pages/user/Contact";

// Admin Pages
import AdminDashboard from "./Pages/admin/AdminDashboard";
import UsersManagement from "./Pages/admin/UsersManagement";
import MedicinesManagement from "./Pages/admin/MedicinesManagement";
import MessagesManagement from "./Pages/admin/MessagesManagement";
import Reports from "./Pages/admin/Reports";

// Components
import ProtectedRoute from "./Components/common/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ========================= */}
        {/* Public Pages */}
        {/* ========================= */}

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* ========================= */}
        {/* User Pages */}
        {/* ========================= */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRole="user">
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-medicine"
          element={
            <ProtectedRoute allowedRole="user">
              <AddMedicine />
            </ProtectedRoute>
          }
        />

        <Route
          path="/contact"
          element={
            <ProtectedRoute allowedRole="user">
              <Contact />
            </ProtectedRoute>
          }
        />

        {/* ========================= */}
        {/* Shared Profile */}
        {/* ========================= */}

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* ========================= */}
        {/* Admin Pages */}
        {/* ========================= */}

        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/users-management"
          element={
            <ProtectedRoute allowedRole="admin">
              <UsersManagement />
            </ProtectedRoute>
          }
        />

        <Route
          path="/medicines-management"
          element={
            <ProtectedRoute allowedRole="admin">
              <MedicinesManagement />
            </ProtectedRoute>
          }
        />

        <Route
          path="/messages-management"
          element={
            <ProtectedRoute allowedRole="admin">
              <MessagesManagement />
            </ProtectedRoute>
          }
        />

        <Route
          path="/reports"
          element={
            <ProtectedRoute allowedRole="admin">
              <Reports />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;