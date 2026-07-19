import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Profile({ onClose }) {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          navigate("/login");
          return;
        }

        const res = await fetch("http://localhost:5000/api/auth/profile", {
          method: "GET",
          headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        });
        const data = await res.json();
        if (data.success) {
          setProfile(data.user);
        }
      } catch (err) {
        console.error("Profile fetch crash log:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, [navigate]);

  const getNameInitials = (fullName) => {
    if (!fullName || fullName === "User") return "MB";
    const parts = fullName.trim().split(/\s+/);
    if (parts.length > 1) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return parts[0].substring(0, 2).toUpperCase();
  };

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout from MediBuddy?")) {
      localStorage.removeItem("token");
      // Forces full window redirection to purge residual states
      window.location.href = "/";
    }
  };

  if (loading) {
    return (
      <div className="profile-overlay">
        <div className="profile-card skeleton">
          <div className="spinner"></div>
          <p style={{ color: "#38bdf8", marginTop: "10px", fontWeight: "500" }}>Fetching Secure Profile Matrix...</p>
        </div>
      </div>
    );
  }

  const u = profile || {};

  return (
    <div className="profile-overlay" onClick={onClose}>
      <style>{`
        .profile-overlay { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(2, 6, 23, 0.8); backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: center; z-index: 99999; animation: fadeIn 0.25s ease-out; }
        .profile-card { background: #11182e; border: 1px solid rgba(56, 189, 248, 0.25); width: 450px; border-radius: 24px; padding: 2.2rem; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7); display: flex; flex-direction: column; align-items: center; position: relative; color: #e5e7eb; }
        .profile-avatar-large { width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(135deg, #38bdf8, #6366f1); display: flex; align-items: center; justify-content: center; font-size: 2rem; font-weight: bold; color: #fff; margin-bottom: 1rem; border: 3px solid rgba(56, 189, 248, 0.4); box-shadow: 0 0 20px rgba(56, 189, 248, 0.3); }
        .profile-card h2 { color: #fff; font-size: 1.5rem; font-weight: 600; margin-bottom: 0.2rem; }
        .profile-card .sub { color: #38bdf8; font-size: 0.85rem; font-weight: 500; letter-spacing: 0.5px; margin-bottom: 1.8rem; }
        .profile-details-grid { width: 100%; display: flex; flex-direction: column; gap: 0.9rem; background: rgba(255, 255, 255, 0.02); padding: 1.2rem; border-radius: 16px; border: 1px solid rgba(255, 255, 255, 0.05); margin-bottom: 1.8rem; }
        .profile-row-item { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255, 255, 255, 0.05); padding-bottom: 0.5rem; }
        .profile-row-item:last-child { border-bottom: none; padding-bottom: 0; }
        .profile-label { font-size: 0.8rem; color: #a0aec0; text-transform: uppercase; font-weight: 600; letter-spacing: 0.5px; }
        .profile-value { font-size: 0.95rem; color: #f3f4f6; font-weight: 500; text-align: right; }
        
        .profile-actions-wrapper { display: flex; gap: 14px; width: 100%; }
        .profile-btn { width: 100%; padding: 13px; border-radius: 12px; border: none; font-weight: bold; font-size: 0.95rem; cursor: pointer; transition: all 0.2s ease; display: flex; align-items: center; justify-content: center; }
        
        .btn-profile-close { background: #1e293b; color: #fff; border: 1px solid rgba(255,255,255,0.1); }
        .btn-profile-close:hover { background: #334155; }
        
        .btn-profile-logout { background: #dc2626; color: #fff; box-shadow: 0 4px 12px rgba(220, 38, 38, 0.25); }
        .btn-profile-logout:hover { background: #b91c1c; box-shadow: 0 0 18px rgba(220, 38, 38, 0.45); transform: translateY(-1px); }
        
        .spinner { width: 40px; height: 40px; border: 4px solid rgba(56, 189, 248, 0.1); border-top-color: #38bdf8; border-radius: 50%; animation: spin 1s infinite linear; }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      `}</style>

      <div className="profile-card" onClick={(e) => e.stopPropagation()}>
        <div className="profile-avatar-large">{getNameInitials(u.fullName)}</div>
        <h2>{u.fullName || "User"}</h2>
        <span className="sub">🩺 MEDIBUDDY REGISTERED MEMBER</span>

        <div className="profile-details-grid">
          <div className="profile-row-item">
            <span className="profile-label">Full Name</span>
            <span className="profile-value">{u.fullName || "Not Provided"}</span>
          </div>
          <div className="profile-row-item">
            <span className="profile-label">Email / Phone</span>
            <span className="profile-value">{u.emailOrPhone || "Not Provided"}</span>
          </div>
          <div className="profile-row-item">
            <span className="profile-label">State</span>
            <span className="profile-value">{u.state || "Not Provided"}</span>
          </div>
          <div className="profile-row-item">
            <span className="profile-label">City</span>
            <span className="profile-value">{u.city || "Not Provided"}</span>
          </div>
          <div className="profile-row-item">
            <span className="profile-label">Zip Code</span>
            <span className="profile-value">{u.zipCode || "Not Provided"}</span>
          </div>
          <div className="profile-row-item">
            <span className="profile-label">Date Of Birth</span>
            <span className="profile-value">{u.dob || "Not Provided"}</span>
          </div>
          <div className="profile-row-item">
            <span className="profile-label">Gender</span>
            <span className="profile-value">{u.gender || "Not Provided"}</span>
          </div>
        </div>

        {/* 🛠️ FIXED: Dashboard navigation button removed completely. Only Close & Logout remain. */}
        <div className="profile-actions-wrapper">
          <button className="profile-btn btn-profile-close" onClick={onClose}>Close Panel</button>
          <button className="profile-btn btn-profile-logout" onClick={handleLogout}>Logout Session</button>
        </div>
      </div>
    </div>
  );
}