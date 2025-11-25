import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

const usersDemo = [
  { id: 1, username: "admin", password: "adminpass", name: "Main Admin", role: "ADMIN", status: "ACTIVE" },
  { id: 7, username: "johnny", password: "pass123", name: "John Treasurer", role: "TREASURER", status: "ACTIVE" },
  { id: 8, username: "aishu", password: "pass456", name: "Aishwarya", role: "MEMBER", status: "ACTIVE" },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (username, password) => {
    const found = usersDemo.find(
      (u) => u.username === username && u.password === password
    );
    if (!found) return { error: "Invalid username or password" };
    if (found.status !== "ACTIVE")
      return { error: "Account disabled by admin" };
    setUser(found);
    return { user: found };
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
