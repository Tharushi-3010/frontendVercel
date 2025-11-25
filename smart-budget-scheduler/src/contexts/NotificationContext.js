import React, { createContext, useContext, useState } from "react";
export const NotificationContext = createContext();
export function NotificationProvider({ children }) {
  const [msg, setMsg] = useState("");
  const notify = (text) => {
    setMsg(text);
    setTimeout(() => setMsg(""), 2500);
  };
  return (
    <NotificationContext.Provider value={{ msg, notify }}>
      {children}
    </NotificationContext.Provider>
  );
}
export const useNotification = () => useContext(NotificationContext);
