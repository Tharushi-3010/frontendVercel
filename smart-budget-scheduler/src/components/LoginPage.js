import React, { useState, useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";

export default function LoginPage() {
  const { login } = useContext(AuthContext);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  const handleSubmit = e => {
    e.preventDefault();
    const result = login(username, password);
    if (result.error) setErr(result.error);
  };

  return (
    <div className="login-container">
      <form className="login-box card" onSubmit={handleSubmit}>
        <h2>Smart Budget Scheduler</h2>
        <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} autoFocus />
        <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        <button type="submit" className="btn-primary">Login</button>
        {err && <div className="error">{err}</div>}
      </form>
    </div>
  );
}
