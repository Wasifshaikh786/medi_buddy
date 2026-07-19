import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [openFeature, setOpenFeature] = useState(null);
  const [openStep, setOpenStep] = useState(null);
  const navigate = useNavigate();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  /* ================= 🔒 HYBRID SESSION GATEKEEPER ================= */
  const handleStartChat = () => {
    const token = localStorage.getItem("token");
    // Agar user pehle se logged in hai, bina login pange ke sidhe Dashboard:
    if (token && token !== "undefined" && token !== "null") {
      navigate("/dashboard");
    } else {
      // Agar logged in nahi hai, seedha login screen
      navigate("/login");
    }
  };

  return (
    <>
      <style>{`
        *{margin:0;padding:0;box-sizing:border-box;font-family:Poppins,sans-serif}
        body{background:radial-gradient(circle at top,#1f3b73,#0b1530);color:#fff}
        .navbar{
          display:flex; justify-content:space-between; align-items:center;
          padding:22px 70px; position:sticky; top:0; z-index:10;
          background:rgba(11,21,48,.85); backdrop-filter:blur(10px);
        }
        .logo{font-size:20px;font-weight:600; cursor: pointer;}
        .nav-links{ display:flex; gap:32px; list-style:none; opacity:.9; }
        .nav-links li{ cursor:pointer; transition:.3s; }
        .nav-links li:hover{ color:#22c55e; }
        .nav-btns{display:flex;gap:14px}

        .btn-primary{
          background:#22c55e; border:none; padding:10px 22px; border-radius:30px;
          color:#fff; cursor:pointer; font-weight:500;
        }
        .btn-outline{
          background:transparent; border:1px solid #38bdf8; padding:10px 22px;
          border-radius:30px; color:#38bdf8; cursor:pointer;
        }

        .hero{
          display:grid; grid-template-columns:1.3fr 1fr; gap:60px;
          padding:90px 70px; align-items:center; position:relative; z-index: 2;
        }
        .badge{
          background:rgba(56,189,248,.15); padding:8px 18px; border-radius:20px;
          font-size:13px; display:inline-block;
        }
        h1{ font-size:52px; line-height:1.2; margin:18px 0; }
        h1 span{color:#22c55e}
        .hero p{opacity:.8;max-width:520px}
        .hero-actions{display:flex;gap:16px;margin-top:26px}
        .hero-meta{ margin-top:24px; display:flex; gap:22px; font-size:14px; opacity:.85; }

        .chat{
          background:rgba(15,23,42,.95); border-radius:22px; padding:22px;
          box-shadow:0 20px 60px rgba(0,0,0,.45);
        }
        .chat-top{ display:flex; justify-content:space-between; font-size:13px; margin-bottom:16px; }
        .online{color:#22c55e}
        .msg{ padding:12px 14px; border-radius:14px; margin-bottom:12px; font-size:14px; }
        .user{background:#1e293b}
        .bot{ background:rgba(34,197,94,.15); border-left:3px solid #22c55e; }
        .chat-bottom{ display:flex; justify-content:space-between; font-size:13px; margin-top:8px; }

        section{padding:90px 70px}
        h2{text-align:center;margin-bottom:12px}
        .desc{ text-align:center; opacity:.7; max-width:760px; margin:0 auto 45px; }

        .grid{ display:grid; grid-template-columns:repeat(3,1fr); gap:26px; }
        .card{ background:rgba(15,23,42,.92); padding:28px; border-radius:20px; cursor:pointer; transition:.3s; }
        .card:hover{transform:translateY(-6px)}
        .card h3{margin-bottom:8px}
        .card p{opacity:.8;font-size:14px}
        .expand{ margin-top:12px; font-size:14px; opacity:.85; }

        .steps{ display:grid; grid-template-columns:repeat(3,1fr); gap:30px; }
        .step span{
          background:#22c55e; width:34px; height:34px; display:inline-flex;
          align-items:center; justify-content:center; border-radius:50%; font-weight:600; margin-bottom:12px;
        }

        .cta{
          margin:70px; padding:50px; background:rgba(34,197,94,.15);
          border-radius:26px; display:flex; justify-content:space-between; align-items:center;
        }
        .cta-actions{display:flex;gap:16px}

        @media(max-width:900px){
          .hero,.grid,.steps{grid-template-columns:1fr}
          section,.hero,.navbar{padding:40px 20px}
          .cta{ flex-direction:column; gap:20px; text-align:center; }
        }
      `}</style>

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo" onClick={() => navigate("/")}>🧠 MediBuddy</div>
        <ul className="nav-links">
          <li onClick={() => scrollTo("home")}>Home</li>
          <li onClick={() => scrollTo("features")}>Features</li>
          <li onClick={() => scrollTo("how-it-works")}>How it works</li>
        </ul>
        <div className="nav-btns">
          <button className="btn-outline" onClick={() => navigate("/login")}>Login</button>
          <button className="btn-primary" onClick={() => navigate("/register")}>Register</button>
        </div>
      </nav>

      {/* HERO */}
      <div className="hero" id="home">
        <div>
          <span className="badge">AI-powered healthcare assistant · 24×7</span>
          <h1>Smarter <span>Healthcare</span>,<br/>with Your AI Chatbot.</h1>
          <p>ML-powered chatbot that understands symptoms, predicts risk level and provides safe guidance.</p>
          <div className="hero-actions">
            {/* ✅ FIXED: Directly triggers logic to check token and redirect */}
            <button className="btn-primary" onClick={handleStartChat}>Start Chat</button>
            <button className="btn-outline" onClick={() => scrollTo("features")}>
              Explore Features
            </button>
          </div>
          <div className="hero-meta">
            <span>⚙ Machine Learning</span>
            <span>🔒 Secure & Private</span>
          </div>
        </div>

        <div className="chat">
          <div className="chat-top">
            <span className="online">Online · 24×7</span>
            <span>&lt; 2 sec</span>
          </div>
          <div className="msg user">I feel feverish and weak.</div>
          <div className="msg bot">Possible viral infection. Drink fluids and rest.</div>
          <div className="msg user">Is it serious?</div>
          <div className="msg bot">Low risk. Monitor symptoms.</div>
          <div className="chat-bottom">
            <span>Risk: <b style={{color:"#22c55e"}}>Low</b></span>
            <span>Confidence: 89%</span>
            <span style={{color:"#38bdf8"}}>Hydrate · Rest</span>
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <section id="features">
        <h2>Why AI Healthcare Chatbot?</h2>
        <p className="desc">Click any feature to see details</p>
        <div className="grid">
          {[
            ["Symptom Analysis","NLP extracts keywords & patterns."],
            ["Risk Prediction","ML estimates severity level."],
            ["24×7 Availability","Instant support anytime."],
            ["Privacy First","Encrypted & anonymized data."],
            ["Medication Guidance","Basic reminders & precautions."],
            ["Emergency Alerts","Detects red-flag symptoms."]
          ].map((f,i)=>(
            <div key={i} className="card" onClick={()=>setOpenFeature(openFeature===i?null:i)}>
              <h3>{f[0]}</h3>
              <p>{f[1]}</p>
              {openFeature===i && (
                <div className="expand">
                  ✔ Used in real-world healthcare systems  
                  <br/>✔ Helps early diagnosis
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works">
        <h2>How Your System Works</h2>
        <p className="desc">Click steps to expand explanation</p>
        <div className="steps">
          {[
            ["User Input","User types symptoms in natural language."],
            ["ML Processing","Text preprocessing + classification."],
            ["Safe Response","Guidance + doctor recommendation."]
          ].map((s,i)=>(
            <div key={i} className="card" onClick={()=>setOpenStep(openStep===i?null:i)}>
              <span>{i+1}</span>
              <h3>{s[0]}</h3>
              <p>{s[1]}</p>
              {openStep===i && (
                <p className="expand">
                  ✔ NLP + trained dataset  
                  <br/>✔ Rule-based safety  
                  <br/>✔ Confidence estimation
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div className="cta">
        <div>
          <h2>Ready to Demo Your AI Healthcare Chatbot?</h2>
          <p>Perfect for final-year project & viva presentation.</p>
        </div>
        <div className="cta-actions">
          {/* ✅ FIXED: Directly triggers logic to check token and redirect */}
          <button className="btn-primary" onClick={handleStartChat}>Open Chatbot</button>
          <button className="btn-outline" onClick={() => navigate("/login")}>Go to Login</button>
        </div>
      </div>
    </>
  );
}