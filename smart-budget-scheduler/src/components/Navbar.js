import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const is = (role) => user.role === role;

  return (
    <nav className="navbar">
      {user && (
        <>
          <Link to="/dashboard">Dashboard</Link>
          {is("ADMIN") && <Link to="/users">Users</Link>}
          {(is("ADMIN") || is("TREASURER")) && <Link to="/budgets">Budgets</Link>}
          {(is("ADMIN") || is("TREASURER")) && <Link to="/transactions">Transactions</Link>}
          <Link to="/deadlines">Deadlines</Link>
          {(is("ADMIN") || is("TREASURER")) && <Link to="/events">Events</Link>}
          {is("ADMIN") && <Link to="/reports">Export Reports</Link>}
          <button style={{ float: "right" }} onClick={handleLogout}>
            Logout
          </button>
        </>
      )}
    </nav>
  );
}
