import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "../styles/auth.css";

export default function Register() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    if (!email || !password) {
      toast.error("Fill all fields");
      return;
    }

    toast.success("Account created 🎉");
    navigate("/");
  };

  return (
    <div className="auth-bg">
      <div className="blob blob1"></div>
      <div className="blob blob2"></div>

      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
        <div className="auth-card">

          <h2>Create Account</h2>

          <input className="auth-input" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
          <input className="auth-input" type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />

          <button className="auth-btn" onClick={handleRegister}>
            Register
          </button>

          <p onClick={() => navigate("/")} style={{ cursor: "pointer", color: "#7c6ef5" }}>
            Back to login
          </p>

        </div>
      </div>
    </div>
  );
}