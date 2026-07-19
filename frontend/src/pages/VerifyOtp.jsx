import React, { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function VerifyOtp() {
  const params = new URLSearchParams(window.location.search);
  const email = params.get("email");

  const navigate = useNavigate();
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔒 Safety check (direct URL open case)
  if (!email) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "radial-gradient(circle at top,#1f3b73,#0b1530)",
          color: "white",
          fontFamily: "Poppins, sans-serif",
        }}
      >
        Invalid or expired verification link
      </div>
    );
  }

  const handleVerifyOtp = async (e) => {
    e.preventDefault();

    if (otp.length !== 6) {
      alert("Enter 6-digit OTP");
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/auth/verify-otp", {
        email,
        otp: otp.trim(), // 🔥 important
      });

      alert(res.data.message || "Email verified successfully");

      // ✅ React way redirect
      navigate("/login");

    } catch (err) {
      alert(err.response?.data?.message || "OTP verification failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* ================= CSS ================= */}
      <style>{`
        * {
          box-sizing: border-box;
          font-family: 'Poppins', sans-serif;
        }

        body {
          margin: 0;
          background: radial-gradient(circle at top, #1f3b73, #0b1530);
          color: #fff;
        }

        .page {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 40px 20px;
        }

        .box {
          width: 100%;
          max-width: 420px;
          background: rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(16px);
          border-radius: 18px;
          padding: 30px;
          border: 1px solid rgba(255, 255, 255, 0.18);
          box-shadow: 0 8px 40px rgba(0, 0, 0, 0.4);
        }

        h2 {
          text-align: center;
          color: #00eaff;
          margin-bottom: 16px;
        }

        p {
          text-align: center;
          color: #d7f3ff;
          margin-bottom: 20px;
          font-size: 14px;
        }

        .email {
          font-size: 0.9rem;
          color: #a5f3fc;
          word-break: break-all;
        }

        input {
          width: 100%;
          padding: 14px;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.25);
          color: #fff;
          font-size: 16px;
          text-align: center;
          letter-spacing: 6px;
          outline: none;
        }

        .btn {
          margin-top: 20px;
          background: linear-gradient(to right, #009dff, #00eaff);
          border: none;
          padding: 14px;
          border-radius: 12px;
          font-weight: 600;
          color: #fff;
          width: 100%;
          cursor: pointer;
          font-size: 16px;
        }

        .btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
      `}</style>

      <div className="page">
        <div className="box">
          <h2>Verify Your Email</h2>

          <p>
            OTP sent to <br />
            <span className="email">{email}</span>
          </p>

          <form onSubmit={handleVerifyOtp}>
            <input
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value.replace(/\D/g, ""))
              }
              maxLength={6}
            />

            <button className="btn" type="submit" disabled={loading}>
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}