import React, { useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, AuthContext } from "./contexts/AuthContext";
import { NotificationProvider } from "./contexts/NotificationContext";
import LoginPage from "./components/LoginPage";
import Dashboard from "./components/Dashboard";
import UserManagement from "./components/UserManagement";
import Budgets from "./components/Budgets";
import Transactions from "./components/Transactions";
import Deadlines from "./components/Deadlines";
import Events from "./components/Events";
import Reports from "./components/Reports";
import Notifications from "./components/Notifications";
import Navbar from "./components/Navbar";
import RoleBasedRoute from "./components/RoleBasedRoute";
import "./styles.css";

function AppRoutes() {
  const { user } = useContext(AuthContext);
  return (
    <>
      {user && <Navbar />}
      <Notifications />
      <Routes>
        <Route path="/" element={user ? <Navigate to="/dashboard" /> : <LoginPage />} />
        <Route
          path="/dashboard"
          element={<RoleBasedRoute minRole={"MEMBER"} Component={Dashboard} />}
        />
        <Route
          path="/users"
          element={<RoleBasedRoute minRole={"ADMIN"} Component={UserManagement} />}
        />
        <Route
          path="/budgets"
          element={<RoleBasedRoute minRole={"MEMBER"} Component={Budgets} />}
        />
        <Route
          path="/transactions"
          element={<RoleBasedRoute minRole={"TREASURER"} Component={Transactions} />}
        />
        <Route
          path="/deadlines"
          element={<RoleBasedRoute minRole={"MEMBER"} Component={Deadlines} />}
        />
        <Route
          path="/events"
          element={<RoleBasedRoute minRole={"TREASURER"} Component={Events} />}
        />
        <Route
          path="/reports"
          element={<RoleBasedRoute minRole={"ADMIN"} Component={Reports} />}
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <Router>
          <AppRoutes />
        </Router>
      </NotificationProvider>
    </AuthProvider>
  );
}
