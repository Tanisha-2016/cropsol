import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AdminAuthContext } from "../../context/AdminAuthContext";
import "../../styles/Login.css";
import { toast } from "react-toastify";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const navigate = useNavigate();
  const { setIsAuthenticated } = useContext(AdminAuthContext);

  const handleLogin = async (e) => {
  e.preventDefault();

  let valid = true;
  setEmailError("");
  setPasswordError("");

  // Validation
  if (!email.trim()) {
    setEmailError("Email is required");
    valid = false;
  }
  if (!password.trim()) {
    setPasswordError("Password is required");
    valid = false;
  }

  if (!valid) return;

  try {
    const res = await fetch("http://localhost:5000/api/admin-login", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (res.ok) {
      toast.success("Login Successful!"); // 🔥 Toast

      setTimeout(() => {
        setIsAuthenticated(true);
        navigate("/");
      }, 1200);

    } else {
      toast.error(data.message || "Invalid Credentials");
      setPasswordError(data.message);
    }

  } catch (error) {
    toast.error("Something went wrong!");
    console.error(error);
  }
};


  return (
    <div className="login-container">
      <div className="login-card">

        <h2>Cropsol Admin</h2>
        <p className="subtitle">Sign in to continue</p>

        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label>Email</label>
            <input 
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {emailError && <span className="error-text">{emailError}</span>}
          </div>

          <div className="input-group">
            <label>Password</label>
            <input 
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {passwordError && <span className="error-text">{passwordError}</span>}
          </div>

          <button className="login-btn">Login</button>
        </form>

        <p className="footer-text">© 2025 Cropsol Agro</p>
      </div>
    </div>
  );
}
