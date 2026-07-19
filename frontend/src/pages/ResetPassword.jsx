import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../api";

const ResetPassword = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  // 👇 Email OTP page se aaya
  const email = location.state?.email;

  /* ================= PASSWORD RULES ================= */
  const passwordRules = {
    length: password.length >= 8,
    upper: /[A-Z]/.test(password),
    lower: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[@$!%*?&]/.test(password),
  };

  const isStrongPassword =
    passwordRules.length &&
    passwordRules.upper &&
    passwordRules.lower &&
    passwordRules.number &&
    passwordRules.special;

  const ruleColor = (ok) => ({ color: ok ? "#16a34a" : "#dc2626" });
  const dotStyle = (ok) => ({
    display: "inline-block",
    width: "10px",
    height: "10px",
    borderRadius: "50%",
    background: ok ? "#16a34a" : "#dc2626",
    marginRight: "8px",
  });

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!password || !confirmPassword) {
      setMessage("❌ Please fill all fields");
      return;
    }

    if (!isStrongPassword) {
      setMessage("❌ Please create a strong password");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("❌ Passwords do not match");
      return;
    }

    try {
      const res = await API.post("/auth/reset-password", {
        email,
        password,
      });

      setMessage("✅ Password reset successful");

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (err) {
      setMessage(
        err.response?.data?.message || "❌ Something went wrong"
      );
    }
  };

  return (
    <>
      <style>{`
        body {
          margin: 0;
          font-family: 'Poppins', sans-serif;
        }

        .reset-wrapper {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg, #02092c, #0f1b5d, #104488);
        }

        .reset-card {
          background: #fff;
          width: 90%;
          max-width: 440px;
          padding: 36px 32px;
          border-radius: 18px;
          box-shadow: 0 25px 50px rgba(0,0,0,0.35);
        }

        .reset-card h2 {
          text-align: center;
          margin-bottom: 8px;
          color: #06174e;
        }

        .reset-card p {
          text-align: center;
          font-size: 14px;
          color: #555;
          margin-bottom: 22px;
        }

        .reset-card input {
          width: 100%;
          padding: 13px;
          border-radius: 12px;
          border: 1px solid #ccc;
          margin-bottom: 16px;
          font-size: 14px;
        }

        .rules {
          font-size: 13px;
          margin-bottom: 18px;
        }

        .rules div {
          margin-bottom: 6px;
        }

        .reset-card button {
          width: 100%;
          padding: 13px;
          border: none;
          border-radius: 12px;
          background: linear-gradient(135deg, #06193f, #0d2f9c);
          color: white;
          font-size: 16px;
          cursor: pointer;
        }

        .message {
          margin-top: 15px;
          text-align: center;
          font-size: 14px;
        }
      `}</style>

      <div className="reset-wrapper">
        <div className="reset-card">
          <h2>Create New Password</h2>
          <p>Set a strong new password</p>

          <form onSubmit={handleResetPassword}>
            <input
              type="password"
              placeholder="New password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {/* PASSWORD RULES */}
            <div className="rules">
              <div style={ruleColor(passwordRules.length)}>
                <span style={dotStyle(passwordRules.length)} />
                Minimum 8 characters
              </div>
              <div style={ruleColor(passwordRules.upper)}>
                <span style={dotStyle(passwordRules.upper)} />
                One uppercase letter
              </div>
              <div style={ruleColor(passwordRules.lower)}>
                <span style={dotStyle(passwordRules.lower)} />
                One lowercase letter
              </div>
              <div style={ruleColor(passwordRules.number)}>
                <span style={dotStyle(passwordRules.number)} />
                One number
              </div>
              <div style={ruleColor(passwordRules.special)}>
                <span style={dotStyle(passwordRules.special)} />
                One special character
              </div>
            </div>

            <input
              type="password"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            <button type="submit">Reset Password</button>
          </form>

          {message && <div className="message">{message}</div>}
        </div>
      </div>
    </>
  );
};

export default ResetPassword;