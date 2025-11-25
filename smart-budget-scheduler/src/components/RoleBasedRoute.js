import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

// Order: ADMIN > TREASURER > MEMBER
const roleRank = { ADMIN: 3, TREASURER: 2, MEMBER: 1 };

export default function RoleBasedRoute({ minRole, Component }) {
  const { user } = useContext(AuthContext);
  if (!user) return <Navigate to="/" />;
  if (roleRank[user.role] < roleRank[minRole]) return <Navigate to="/dashboard" />;
  return <Component />;
}
