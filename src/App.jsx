import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Dashboard from "./Pages/Dashboard";
import AddMedicine from "./Pages/AddMedicine";

import AdminDashboard from "./Pages/AdminDashboard";
import Profile from "./Pages/Profile";
import Contact from "./Pages/Contact";
import UsersManagement from "./Pages/UsersManagement";
import MedicinesManagement from "./Pages/MedicinesManagement";
import MessagesManagement from "./Pages/MessagesManagement";
import Reports from "./Pages/Reports";

import ProtectedRoute from "./Components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* User Pages */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-medicine"
          element={
            <ProtectedRoute>
              <AddMedicine />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/contact"
          element={
            <ProtectedRoute>
              <Contact />
            </ProtectedRoute>
          }
        />

        {/* Admin Pages */}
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