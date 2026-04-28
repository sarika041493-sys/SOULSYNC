import React, { useState } from "react";
import SoulSyncDashboard from "./pages/SoulSyncDashboard";

function Login({ onNavigate }) {
  return (
    <div className="auth-bg">
      <div className="auth-card">
        <h2>🔐 Login</h2>

        <input id="email" placeholder="Email" />
        <input id="pass" type="password" placeholder="Password" />

        <button onClick={() => onNavigate("dashboard")}>
          Login
        </button>

        <p onClick={() => onNavigate("register")}>
          Create account
        </p>
      </div>
    </div>
  );
}

function Register({ onNavigate }) {
  return (
    <div className="auth-bg">
      <div className="auth-card">
        <h2>📝 Register</h2>

        <input placeholder="Email" />
        <input type="password" placeholder="Password" />

        <button onClick={() => onNavigate("login")}>
          Register
        </button>

        <p onClick={() => onNavigate("login")}>
          Back to Login
        </p>
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("login");

  if (page === "dashboard") return <SoulSyncDashboard />;

  if (page === "register") return <Register onNavigate={setPage} />;

  return <Login onNavigate={setPage} />;
}