import React from "react";
import { useNotification } from "../contexts/NotificationContext";
export default function Notifications() {
  const { msg } = useNotification();
  return msg ? <div className="notification">{msg}</div> : null;
}

