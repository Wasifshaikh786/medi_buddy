import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../api";

const ForgotOtp = () => {
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");

  const location = useLocation();
  const navigate = useNavigate();

  // 👇 Email Forgot page se aaya
  const email = location.state?.email;

  // ❗ Guard: direct access / refresh case
  if (!email) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#02092c",
          color: "white",
          fontFamily: "Poppins, sans-serif",
        }}
      >
        Invalid access. Please restart forgot password process.
      </div>
    );
  }

  const handleVerifyOtp = async (e) => {
    e.preventDefault();

    if (otp.length !== 6) {
      setMessage("❌ Enter valid 6-digit OTP");
      return;
    }

    try {
      const res = await API.post("/auth/verify-forgot-otp", {
        email,
        otp,
      });

      setMessage("✅ OTP verified");

      // 👉 Reset password page par bhejo
      navigate("/reset-password", { state: { email } });

    } catch (err) {
      setMessage(
        err.response?.data?.message || "❌ Invalid OTP"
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

        .otp-wrapper {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg, #02092c, #0f1b5d, #104488);
        }

        .otp-card {
          background: #fff;
          width: 90%;
          max-width: 420px;
          padding: 36px 32px;
          border-radius: 18px;
          box-shadow: 0 25px 50px rgba(0,0,0,0.3);
        }

        .otp-card h2 {
          text-align: center;
          margin-bottom: 10px;
          color: #06174e;
        }

        .otp-card p {
          text-align: center;
          font-size: 14px;
          color: #555;
          margin-bottom: 26px;
        }

        .otp-card input {
          width: 100%;
          padding: 13px;
          border-radius: 12px;
          border: 1px solid #ccc;
          margin-bottom: 18px;
          font-size: 18px;
          text-align: center;
          letter-spacing: 6px;
        }

        .otp-card button {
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

      <div className="otp-wrapper">
        <div className="otp-card">
          <h2>Enter OTP</h2>
          <p>
            OTP sent to <br />
            <b>{email}</b>
          </p>

          <form onSubmit={handleVerifyOtp}>
            <input
              type="text"
              placeholder="Enter 6-digit OTP"
              value={otp}
              maxLength={6}
              onChange={(e) =>
                setOtp(
                  e.target.value.replace(/\D/g, "").trim()
                )
              }
            />

            <button type="submit">Verify OTP</button>
          </form>

          {message && <div className="message">{message}</div>}
        </div>
      </div>
    </>
  );
};

export default ForgotOtp;