import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Profile from "./Profile"; 

export default function Dashboard() {
  const navigate = useNavigate();

  const [messages, setMessages] = useState([]);
  const [chatHistory, setChatHistory] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [showWelcome, setShowWelcome] = useState(true);
  const [activeSessionId, setActiveSessionId] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [sessionToDelete, setSessionToDelete] = useState(null);

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [userName, setUserName] = useState("User"); 

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isThinking]);

  /* ================= 🔒 DASHBOARD SECURITY & DATA FETCH ================= */
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token || token === "undefined" || token === "null") {
      navigate("/login");
      return;
    }

    const fetchHistoryAndUser = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/history", {
          headers: { "Authorization": `Bearer ${token}` }
        });
        const data = await res.json();
        if (data.success) {
          setChatHistory(data.history || []);
        }

        const profileRes = await fetch("http://localhost:5000/api/auth/profile", {
          method: "GET",
          headers: { "Authorization": `Bearer ${token}` }
        });
        const profileData = await profileRes.json();
        if (profileData.success && profileData.user?.fullName) {
          setUserName(profileData.user.fullName);
        }
      } catch (err) {
        console.error("Dashboard fetch error:", err);
      }
    };

    fetchHistoryAndUser();
  }, [navigate]);

  const getNameInitials = (fullName) => {
    if (!fullName || fullName === "User") return "MB";
    const parts = fullName.trim().split(/\s+/);
    if (parts.length > 1) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return parts[0].substring(0, 2).toUpperCase();
  };

  const handleLoadSession = async (sessionId) => {
    if (sessionToDelete === sessionId) return;
    try {
      setActiveSessionId(sessionId);
      setShowWelcome(false);
      setSessionToDelete(null);
      const res = await fetch(`http://localhost:5000/api/history/${sessionId}`);
      const data = await res.json();
      if (data.success) {
        setMessages(data.messages || []);
      }
    } catch (err) {
      console.error("Failed to load session:", err);
    }
  };

  const handleNewChat = () => {
    setMessages([]);
    setActiveSessionId("");
    setShowWelcome(true);
    setSessionToDelete(null);
  };

  const handleSendMessage = async () => {
    const text = inputValue.trim();
    if (!text) return;

    setShowWelcome(false);
    setMessages((prev) => [...prev, { role: "user", text }]);
    setInputValue("");
    setIsThinking(true);

    try {
      const delayPromise = new Promise((resolve) => setTimeout(resolve, 1500));
      const apiPromise = fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, sessionId: activeSessionId })
      });

      const [res] = await Promise.all([apiPromise, delayPromise]);
      const data = await res.json();
      setIsThinking(false);

      if (data.success) {
        if (!activeSessionId) setActiveSessionId(data.sessionId);
        let fullReply = data.reply;
        let currentLength = 0;
        setMessages((prev) => [...prev, { role: "bot", text: "" }]);

        const interval = setInterval(() => {
          currentLength += 8;
          if (currentLength >= fullReply.length) {
            setMessages((prev) => {
              const updated = [...prev];
              updated[updated.length - 1].text = fullReply;
              return updated;
            });
            clearInterval(interval);
          } else {
            setMessages((prev) => {
              const updated = [...prev];
              updated[updated.length - 1].text = fullReply.substring(0, currentLength);
              return updated;
            });
          }
        }, 15);

        if (data.history) setChatHistory(data.history);
      } else {
        setMessages((prev) => [...prev, { role: "bot", text: "🤔 Process error. Please input clearly." }]);
      }
    } catch (error) {
      setIsThinking(false);
      setMessages((prev) => [...prev, { role: "bot", text: "❌ Backend connection error." }]);
    }
  };

  const confirmDeleteSession = async (e, sessionId) => {
    e.stopPropagation();
    try {
      const res = await fetch(`http://localhost:5000/api/history/${sessionId}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        setSessionToDelete(null);
        if (activeSessionId === sessionId) handleNewChat();
        setChatHistory((prev) => prev.filter((h) => h._id !== sessionId));
      }
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  const executeLogout = () => {
    localStorage.removeItem("token");
    setShowLogoutConfirm(false);
    navigate("/");
  };

  return (
    <>
      <style>{`
        :root{ --bg-dark:#0a0f25; --bg-light:#11182e; --primary:#38bdf8; --secondary:#22c55e; --text-main:#e5e7eb; --text-muted:#a0aec0; }
        *{margin:0;padding:0;box-sizing:border-box;font-family:Poppins,sans-serif}
        body{ background:radial-gradient(circle at top,#0b1b3a,#020617); color:var(--text-main); overflow:hidden;}
        .app{display:flex;height:100vh;width:100vw; position: relative; background:#020617;}
        .sidebar{ width: 260px; min-width: 260px; background:var(--bg-light); padding:1rem; display:flex; flex-direction:column; border-right:1px solid rgba(56,189,248,.2); transition: all 0.3s; overflow: hidden; }
        .sidebar.collapsed { width: 0px; min-width: 0px; padding: 0px; border-right: none; }
        .sidebar-header{display:flex;gap:.8rem;align-items:center;margin-bottom:1rem; white-space: nowrap;}
        
        /* 🛠️ FIXED: Avatar profile open trigger handles click directly */
        .logo-circle{ width:44px; height:44px; border-radius:50%; background:linear-gradient(135deg,#38bdf8,#6366f1); display:flex; align-items:center; justify-content:center; font-weight: bold; color: #fff; cursor: pointer; border: 2px solid rgba(255,255,255,0.1); }
        .logo-circle:hover { transform: scale(1.05); box-shadow: 0 0 14px rgba(56,189,248,0.4); }
        
        .new-chat-btn{ margin:.7rem 0; padding:.6rem; border-radius:999px; border:1px solid rgba(56,189,248,.4); background:transparent; color:#fff; cursor:pointer; }
        .history-list { flex: 1; overflow-y: auto; margin-top: 10px; display: flex; flex-direction: column; gap: 8px; }
        .history-item-container { display: flex; flex-direction: column; gap: 4px; position: relative; }
        .history-item { position: relative; padding: 10px; padding-right: 38px; background: rgba(255,255,255,0.05); border-radius: 8px; font-size: 0.9rem; cursor: pointer; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .history-item:hover, .history-item.active { background: rgba(56,189,248,0.15); border-left: 3px solid var(--primary); }
        .delete-icon-btn { position: absolute; right: 8px; top: 50%; transform: translateY(-50%); background: transparent; border: none; color: #a0aec0; font-size: 1rem; cursor: pointer; display: none; }
        .history-item:hover .delete-icon-btn { display: block; }
        .inline-delete-prompt { background: #1e293b; border: 1px solid rgba(239, 68, 68, 0.4); border-radius: 6px; padding: 8px 12px; display: flex; flex-direction: column; gap: 6px; font-size: 0.8rem; }
        .inline-prompt-actions { display: flex; gap: 8px; justify-content: flex-end; }
        .inline-btn { border: none; padding: 4px 8px; border-radius: 4px; cursor: pointer; font-size: 0.75rem; font-weight: bold; }
        .inline-btn-cancel { background: transparent; border: 1px solid var(--text-muted); color: #fff; }
        .inline-btn-delete { background: #dc2626; color: #fff; }
        .main{flex:1; display:flex; flex-direction:column; background: transparent; overflow: hidden;}
        .main-header{ height:60px; display:flex; justify-content:space-between; align-items:center; padding:0 1.5rem; border-bottom:1px solid rgba(56,189,248,.2); background: rgba(17,24,46,0.5); backdrop-filter: blur(8px); }
        .toggle-sidebar-btn { background: transparent; border: 1px solid rgba(56,189,248,0.3); color: var(--primary); font-size: 1.2rem; cursor: pointer; padding: 6px 12px; border-radius: 6px; }
        .chat-area{flex:1; overflow-y:auto; padding:1.5rem; display:flex; flex-direction:column;}
        .welcome{text-align:center; margin-top:2rem}
        .welcome-title{ font-size:2.2rem; color:var(--primary); font-weight: 600; }
        .suggestions{ margin-top:2.5rem; display:grid; grid-template-columns:repeat(3,1fr); gap:22px; }
        .suggestion-card{ background:rgba(15,23,42,.9); border:1px solid rgba(56,189,248,.3); border-radius:16px; padding:20px; cursor:pointer; }
        .messages{display:flex; flex-direction:column; gap:1.2rem; flex: 1;}
        .message-row{display:flex; gap:.8rem; margin-bottom: 4px;}
        .message-user{justify-content:flex-end}
        .avatar{ width:36px; height:36px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:bold; font-size: 0.85rem; min-width: 36px; }
        .avatar.user{background:#22c55e; color: #fff;}
        .avatar.bot{background:#38bdf8; color: #000;}
        .bubble{ background:rgba(17,24,46,0.85); border:1px solid rgba(56,189,248,.15); padding:.8rem 1.2rem; border-radius:1rem; max-width:75%; color: var(--text-main); line-height: 1.5; font-size: 0.95rem; }
        .message-user .bubble { background: rgba(56,189,248,0.15); border-color: rgba(56,189,248,0.3); border-top-right-radius: 0.2rem; }
        .input-box-container { display: flex; align-items: center; gap: 12px; padding: 1.2rem; background: var(--bg-light); border-top: 1px solid rgba(56,189,248,.2); }
        textarea{ flex: 1; height: 52px; resize:none; padding:14px; border:1px solid rgba(56,189,248,.2); border-radius:10px; outline:none; background:#020617; color:#fff; font-size: 0.95rem; }
        .action-btn { background:#38bdf8; border:none; border-radius:10px; padding: 0 24px; height: 52px; color: #000; font-weight: bold; cursor:pointer; }
        .profile-overlay { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(2,6,23,0.75); backdrop-filter: blur(6px); display: flex; align-items: center; justify-content: center; z-index: 9999; }
        .logout-popup-card { background: var(--bg-light); border: 1px solid rgba(239, 68, 68, 0.4); width: 360px; border-radius: 16px; padding: 1.8rem; text-align: center; }
        .logout-actions-flex { display: flex; gap: 12px; justify-content: center; margin-top: 14px; }
        .logout-action-btn { padding: 8px 20px; border-radius: 8px; font-weight: bold; font-size: 0.85rem; cursor: pointer; border: none; }
        .btn-logout-confirm-yes { background: #dc2626; color: #fff; }
        .btn-logout-confirm-no { background: transparent; border: 1px solid var(--text-muted); color: #fff; }

        /* 👑 PREMIUM DOCK ACTION LINK STYLING */
        .btn-premium-home {
          background: rgba(56, 189, 248, 0.1); 
          color: #38bdf8; 
          border: 1px solid rgba(56, 189, 248, 0.35); 
          padding: 6px 16px; 
          border-radius: 8px; 
          cursor: pointer; 
          font-size: 13px; 
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: all 0.25s ease;
        }
        .btn-premium-home:hover {
          background: rgba(56, 189, 248, 0.25);
          border-color: #38bdf8;
          box-shadow: 0 0 12px rgba(56, 189, 248, 0.3);
          transform: translateY(-1px);
        }
      `}</style>

      <div className="app">
        <aside className={`sidebar ${!isSidebarOpen ? "collapsed" : ""}`}>
          <div className="sidebar-header">
            {/* 🛠️ FIXED: Click opens profile modal instantly now */}
            <div className="logo-circle" onClick={() => setIsProfileOpen(true)}>
              {getNameInitials(userName)}
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <strong style={{ color: "#fff", fontSize: "0.95rem", cursor: "pointer" }} onClick={() => setIsProfileOpen(true)}>MediBuddy</strong>
              <span style={{ color: "var(--primary)", fontSize: "0.75rem", cursor: "pointer" }} onClick={() => setIsProfileOpen(true)}>View Profile</span>
            </div>
          </div>
          <button className="new-chat-btn" onClick={handleNewChat}>＋ New Chat</button>

          <div className="history-list">
            {chatHistory.map((item) => (
              <div key={item._id} className="history-item-container">
                <div className={`history-item ${activeSessionId === item._id ? 'active' : ''}`} onClick={() => handleLoadSession(item._id)}>
                  💬 {item.title}
                  <button className="delete-icon-btn" onClick={(e) => { e.stopPropagation(); setSessionToDelete(item._id); }}>🗑️</button>
                </div>

                {sessionToDelete === item._id && (
                  <div className="inline-delete-prompt" onClick={(e) => e.stopPropagation()}>
                    <span style={{ color: "#f87171" }}>Delete this chat log?</span>
                    <div className="inline-prompt-actions">
                      <button className="inline-btn inline-btn-cancel" onClick={() => setSessionToDelete(null)}>No</button>
                      <button className="inline-btn inline-btn-delete" onClick={(e) => confirmDeleteSession(e, item._id)}>Yes</button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </aside>

        <div className="main">
          <div className="main-header">
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <button className="toggle-sidebar-btn" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
                {isSidebarOpen ? "◀" : "☰"}
              </button>
              <strong style={{ fontSize: "1.05rem", color: "#fff" }}>MediBuddy Consultation Desk</strong>
            </div>
            
            <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
              {/* 🛠️ PREMIUM HOME BUTTON INJECTED CLEANLY */}
              <button className="btn-premium-home" onClick={() => navigate("/")}>
                <span>🏠</span> Home
              </button>

              <button 
                onClick={() => setShowLogoutConfirm(true)} 
                style={{ backgroundColor: "rgba(239,68,68,0.15)", color: "#f87171", border: "1px solid rgba(239,68,68,0.3)", padding: "6px 14px", borderRadius: "6px", cursor: "pointer", fontSize: "13px", fontWeight: "bold" }}
              >
                Logout
              </button>
            </div>
          </div>

          <div className="chat-area">
            {showWelcome && (
              <div className="welcome">
                <h1 className="welcome-title">Hi, I'm MediBuddy 👋</h1>
                <p style={{marginTop: "8px", color: "var(--text-muted)"}}>Ask about symptoms, diet, stress or sleep.</p>
                <div className="suggestions">
                  <div className="suggestion-card" onClick={() => { setInputValue("I have headache and mild fever"); }}>
                    <h3 style={{color: "var(--primary)"}}>🤕 Headache & Fever</h3>
                  </div>
                  <div className="suggestion-card" onClick={() => { setInputValue("I have extreme leg pain"); }}>
                    <h3 style={{color: "var(--primary)"}}>🦵 Leg Pain</h3>
                  </div>
                  <div className="suggestion-card" onClick={() => { setInputValue("I am stressed and unable to sleep"); }}>
                    <h3 style={{color: "var(--primary)"}}>😴 Sleep & Stress</h3>
                  </div>
                </div>
              </div>
            )}

            <div className="messages">
              {messages.map((msg, index) => (
                <div key={index} className={`message-row ${msg.role === "user" ? "message-user" : ""}`}>
                  {msg.role !== "user" && <div className="avatar bot">M</div>}
                  <div className="bubble" dangerouslySetInnerHTML={{ __html: msg.text.replace(/\n/g, '<br/>') }} />
                  {msg.role === "user" && <div className="avatar user">{getNameInitials(userName)}</div>}
                </div>
              ))}
              {isThinking && (
                <div className="message-row">
                  <div className="avatar bot">M</div>
                  <div className="bubble">...</div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </div>

          <div className="input-box-container">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSendMessage(); } }}
              placeholder="Describe your health symptoms clearly..."
            />
            <button className="action-btn" onClick={handleSendMessage}>Send ➤</button>
          </div>
        </div>
      </div>

      {isProfileOpen && <Profile onClose={() => setIsProfileOpen(false)} />}

      {showLogoutConfirm && (
        <div className="profile-overlay" onClick={() => setShowLogoutConfirm(false)}>
          <div className="logout-popup-card" onClick={(e) => e.stopPropagation()}>
            <h3 style={{color: "#f87171"}}>Confirm Logout</h3>
            <p style={{color: "var(--text-muted)", marginTop: "10px"}}>Are you sure you want to end your active session?</p>
            <div className="logout-actions-flex">
              <button className="logout-action-btn btn-logout-confirm-yes" onClick={executeLogout}>Yes, Logout</button>
              <button className="logout-action-btn btn-logout-confirm-no" onClick={() => setShowLogoutConfirm(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}