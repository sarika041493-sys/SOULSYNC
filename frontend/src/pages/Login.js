import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "../styles/auth.css";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      toast.error("Enter credentials");
      return;
    }

    toast.success("Login successful ✨");
    navigate("/dashboard", { state: { mood: "Happy" } });
  };

  return (
    <div className="auth-bg">
      <div className="blob blob1"></div>
      <div className="blob blob2"></div>

      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
        <div className="auth-card">

          <h2>SoulSync Login</h2>

          <input className="auth-input" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
          <input className="auth-input" type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />

          <button className="auth-btn" onClick={handleLogin}>
            Login
          </button>

          <p onClick={() => navigate("/register")} style={{ cursor: "pointer", color: "#7c6ef5" }}>
            Create account
          </p>

        </div>
      </div>
    </div>
  );
}