import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setMessage("❌ Please fill all fields");
      return;
    }

    try {
      const res = await API.post("/auth/login", {
        emailOrPhone: email.trim(), 
        password: password,
      });

      const validToken = res.data.token;
      if (!validToken) {
        setMessage("❌ Server error: No valid token received.");
        return;
      }

      // ✅ 1. Token Save karo
      localStorage.setItem("token", validToken);
      setMessage("✅ Login successful");

      // ✅ 2. Clean Routing: Isse Dashboard turant khulega
      navigate("/dashboard");

    } catch (err) {
      setMessage(
        err.response?.data?.message || "❌ Login failed"
      );
    }
  };

  return (
    <>
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; padding: 0; overflow-x: hidden; font-family: 'Poppins', sans-serif; }
        .login-wrapper {
          width: 100vw; min-height: 100vh; display: flex; justify-content: center;
          align-items: center; background: linear-gradient(135deg, #040b2aff, #08274aff, #14518aff);
        }
        .login-card {
          background: #ffffff; width: 90%; max-width: 420px; padding: 38px 32px;
          border-radius: 18px; box-shadow: 0 25px 50px rgba(0, 0, 0, 0.35);
        }
        .login-card h2 { text-align: center; margin-bottom: 8px; color: #061342ff; }
        .login-card p { text-align: center; font-size: 14px; color: #555; margin-bottom: 28px; }
        .login-card input {
          width: 100%; padding: 13px 15px; border-radius: 12px; border: 1px solid #ccc;
          outline: none; font-size: 14px; margin-bottom: 18px;
        }
        .login-card input:focus { border-color: #1b0d60ff; }
        .login-card button {
          width: 100%; padding: 13px; border: none; border-radius: 12px;
          background: linear-gradient(135deg, #072344ff, #190c6aff); color: #fff;
          font-size: 16px; cursor: pointer; transition: 0.3s ease; margin-top: 10px;
        }
        .login-card button:hover { transform: translateY(-2px); opacity: 0.95; }
        .message { margin-top: 15px; text-align: center; font-size: 14px; font-weight: 500;}
        .login-links { display: flex; justify-content: space-between; margin-top: 22px; }
        .login-links span { font-size: 14px; color: #07103fff; font-weight: 500; cursor: pointer; }
      `}</style>

      <div className="login-wrapper">
        <div className="login-card">
          <h2>Login</h2>
          <p>Welcome back! Please login to your account</p>

          <form onSubmit={handleLogin}>
            <input
              type="text"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit">Login</button>
          </form>

          {message && <div className="message">{message}</div>}

          <div className="login-links">
            <span onClick={() => navigate("/forgot")}>Forgot Password?</span>
            <span onClick={() => navigate("/register")}>Create Account</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;