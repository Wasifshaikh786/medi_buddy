import API from "../api";
import { useNavigate } from "react-router-dom";


import React, { useState } from "react";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();


 const handleSubmit = async (e) => {
  e.preventDefault();

  if (!email) {
    setMessage("❌ Please enter your email");
    return;
  }

  try {
    // 🔹 Backend ko bolo OTP bhejne ke liye
    const res = await API.post("/auth/forgot-password", {
      email,
    });

    setMessage("✅ OTP sent to your email");

    // 🔹 User ko Enter OTP page par bhejo
    navigate("/forgot-otp", { state: { email } });

  } catch (err) {
    setMessage(
      err.response?.data?.message || "❌ Something went wrong"
    );
  }
};

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          padding: 0;
          overflow-x: hidden; /* 🔥 side cut fix */
          font-family: 'Poppins', sans-serif;
        }

        .forgot-wrapper {
          width: 100vw;
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(
            135deg,
            #02092cff,
            #0f1b5dff,
            #104488ff
          );
        }

        .forgot-card {
          background: #ffffff;
          width: 90%;
          max-width: 420px;
          padding: 36px 32px;
          border-radius: 18px;
          box-shadow: 0 25px 50px rgba(156, 158, 159, 0.35);
        }

        .forgot-card h2 {
          text-align: center;
          margin-bottom: 10px;
          color: #06174eff;
        }

        .forgot-card p {
          text-align: center;
          font-size: 14px;
          color: #555;
          margin-bottom: 26px;
        }

        .forgot-card input {
          width: 100%;
          padding: 13px 15px;
          border-radius: 12px;
          border: 1px solid #ccc;
          outline: none;
          font-size: 14px;
          margin-bottom: 22px;
        }

        .forgot-card input:focus {
          border-color: #070741ff;
        }

        .forgot-card button {
          width: 100%;
          padding: 13px;
          border: none;
          border-radius: 12px;
          background: linear-gradient(135deg, #06193fff, #0d2f9cff);
          color: #fff;
          font-size: 16px;
          cursor: pointer;
          transition: 0.3s ease;
        }

        .forgot-card button:hover {
          transform: translateY(-2px);
          opacity: 0.95;
        }

        .message {
          margin-top: 15px;
          text-align: center;
          font-size: 14px;
        }

        .back-login {
          text-align: center;
          margin-top: 22px;
        }

        .back-login a {
          color: #113873ff;
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
        }
      `}</style>

      <div className="forgot-wrapper">
        <div className="forgot-card">
          <h2>Reset Password</h2>
          <p>Enter your registered email to reset password</p>

          <form onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <button type="submit">Send Otp</button>
          </form>

          {message && <div className="message">{message}</div>}

          <div className="back-login">
            <a href="/">← Back to Login</a>
          </div>
        </div>
      </div>
    </>
  );
};

export default ForgotPassword;