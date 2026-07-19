import React, { useState } from "react";
import API from "../api";

export default function Register() {

  /* ================= STATES ================= */
  const [fullName, setFullName] = useState(""); // 🛠️ Added missing name state binding
  const [showPwd, setShowPwd] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [emailPhone, setEmailPhone] = useState("");
  const [terms, setTerms] = useState(false);

  const stateCityMap = {
    "West Bengal": ["Kolkata","Howrah","Durgapur","Siliguri","Other / Enter manually"],
    "Maharashtra": ["Mumbai","Pune","Nagpur","Nashik","Other / Enter manually"],
    "Delhi": ["New Delhi","Delhi","Other / Enter manually"],
    "Karnataka": ["Bengaluru","Mysuru","Mangalore","Other / Enter manually"],
    "Uttar Pradesh": ["Lucknow","Kanpur","Noida","Agra","Other / Enter manually"],
  };

  const [stateVal, setStateVal] = useState("");
  const [cityVal, setCityVal] = useState("");
  const [manualCity, setManualCity] = useState("");
  const [zip, setZip] = useState("");
  
  // 🛠️ Added missing states for Date of Birth & Gender selection
  const [dobVal, setDobVal] = useState("");
  const [genderVal, setGenderVal] = useState("");

  const handleZip = (e) => {
    const onlyNums = e.target.value.replace(/\D/g, "");
    if (onlyNums.length <= 6) setZip(onlyNums);
  };

  /* ================= VALIDATIONS ================= */
  const passwordRules = {
    length: password.length >= 8,
    upper: /[A-Z]/.test(password),
    lower: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[@$!%*?&]/.test(password),
  };

  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailPhone);
  const isPhone = /^[0-9]{10}$/.test(emailPhone);

  /* ================= REGISTER HANDLER ================= */
  const handleRegister = async (e) => {
    e.preventDefault();

    if (!fullName.trim()) {
      alert("Please enter your full name.");
      return;
    }

    if (!terms) {
      alert("Please accept Terms & Conditions");
      return;
    }

    if (!isEmail && !isPhone) {
      alert("Enter valid email or phone");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (!stateVal || !cityVal || !zip || !dobVal || !genderVal) {
      alert("Please fill all mandatory address and demographic fields.");
      return;
    }

    const finalCity = cityVal === "Other / Enter manually" ? manualCity : cityVal;

    try {
      // 🛠️ SYNCED PAYLOAD: Sending the precise structural keys expected by authController.js
      const res = await API.post("/auth/register", {
        fullName: fullName.trim(),
        emailOrPhone: emailPhone.trim(), // 🚀 Exact backend matched variable mapping parameter
        password,
        state: stateVal,
        city: finalCity,
        zipCode: zip,
        dob: dobVal,
        gender: genderVal
      });

      alert("OTP sent successfully to your account destination.");

      // 👉 Redirect to OTP verification terminal context
      window.location.href = `/verify-otp?email=${emailPhone}`;

    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  const ruleColor = (ok) => ({ color: ok ? "#22c55e" : "#ff7b7b" });
  const dotColor = (ok) => ({ background: ok ? "#22c55e" : "#ff4d4f" });

  return (
    <>
      {/* ================= CSS ================= */}
      <style>{`
        *{box-sizing:border-box;font-family:Poppins,sans-serif}
        body{margin:0;background:radial-gradient(circle at top,#1f3b73,#0b1530);color:#fff}
        .page{min-height:100vh;display:flex;justify-content:center;align-items:center;padding:40px 20px}
        .box{
          width:100%;max-width:780px;
          background:rgba(255,255,255,.12);
          backdrop-filter:blur(16px);
          border-radius:18px;
          padding:30px;
          border:1px solid rgba(255,255,255,.18);
          box-shadow:0 8px 40px rgba(0,0,0,.4)
        }
        h2{text-align:center;color:#00eaff;margin-bottom:26px}
        label{font-size:.95rem;margin-bottom:6px;display:block}
        input,select{
          width:100%;padding:12px 14px;border-radius:8px;
          background:rgba(255,255,255,.08);
          border:1px solid rgba(255,255,255,.25);
          color:#fff;
        }
        input::placeholder{color:#cfefff}
        select option{color:#000;background:#fff}
        select:disabled{opacity:.6}
        .row{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-bottom:18px}
        .row-3{display:grid;grid-template-columns:2fr 1fr 1fr;gap:18px;margin-bottom:18px}
        .full{grid-column:1/-1}
        .pwd-row{display:grid;grid-template-columns:1fr auto 1fr;gap:12px;align-items:end;margin-bottom:18px}
        .show-btn{
          padding:12px 14px;border-radius:8px;
          background:rgba(255,255,255,.15);
          border:1px solid rgba(255,255,255,.25);
          color:#dff6ff;cursor:pointer;height:47px;
        }
        .pwd-help{margin-bottom:18px;font-size:.9rem}
        .pwd-help ul{list-style:none;padding-left:0;margin-top:6px}
        .pwd-help li{display:flex;align-items:center;gap:8px;margin-bottom:4px}
        .dot{width:10px;height:10px;border-radius:50%}
        small{font-size:.85rem}
        .warn{color:#ff7b7b}
        .ok{color:#22c55e}
        .terms{
          display:grid;grid-template-columns:18px 1fr;
          gap:10px;margin:20px 0;font-size:.95rem;color:#d7f3ff
        }
        .terms a{color:#00eaff}
        .btn-primary{
          background:linear-gradient(to right,#009dff,#00eaff);
          border:none;padding:14px;border-radius:12px;
          font-weight:600;color:#fff;width:100%;
          cursor:pointer;font-size:16px
        }
        .login{text-align:center;margin-top:16px}
        .login span{color:#00eaff;cursor:pointer}
        @media(max-width:600px){
          .row,.row-3,.pwd-row{grid-template-columns:1fr}
        }
      `}</style>

      <div className="page">
        <form className="box" onSubmit={handleRegister}>
          <h2>Create Your MediBuddy Account</h2>

          {/* NAME */}
          <div className="row">
            <div className="full">
              <label>Full Name</label>
              <input 
                placeholder="Enter your name" 
                value={fullName}
                onChange={(e) => setFullName(e.target.value)} // 🛠️ Dynamic binding added
              />
            </div>
          </div>

          {/* EMAIL / PHONE */}
          <div className="row">
            <div className="full">
              <label>Email or Phone</label>
              <input
                placeholder="Email or 10-digit phone"
                value={emailPhone}
                onChange={(e)=>setEmailPhone(e.target.value)}
              />
              {emailPhone && !isEmail && !isPhone && (
                <small className="warn">❌ Enter valid email or 10-digit phone</small>
              )}
              {(isEmail || isPhone) && (
                <small className="ok">✅ Valid</small>
              )}
            </div>
          </div>

          {/* PASSWORD */}
          <div className="pwd-row">
            <div>
              <label>Password</label>
              <input
                type={showPwd ? "text" : "password"}
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
                placeholder="Create a strong password"
              />
            </div>

            <button type="button" className="show-btn" onClick={()=>setShowPwd(!showPwd)}>
              {showPwd ? "Hide" : "Show"}
            </button>

            <div>
              <label>Confirm Password</label>
              <input
                type={showPwd ? "text" : "password"}
                value={confirmPassword}
                onChange={(e)=>setConfirmPassword(e.target.value)}
                placeholder="Repeat password"
              />
              {confirmPassword && password !== confirmPassword && (
                <small className="warn">❌ Passwords do not match</small>
              )}
              {confirmPassword && password === confirmPassword && (
                <small className="ok">✅ Passwords match</small>
              )}
            </div>
          </div>

          {/* PASSWORD RULES */}
          <div className="pwd-help">
            <div>Make a strong password — follow these rules:</div>
            <ul>
              <li style={ruleColor(passwordRules.length)}>
                <span className="dot" style={dotColor(passwordRules.length)} /> Minimum 8 characters
              </li>
              <li style={ruleColor(passwordRules.upper)}>
                <span className="dot" style={dotColor(passwordRules.upper)} /> One uppercase letter
              </li>
              <li style={ruleColor(passwordRules.lower)}>
                <span className="dot" style={dotColor(passwordRules.lower)} /> One lowercase letter
              </li>
              <li style={ruleColor(passwordRules.number)}>
                <span className="dot" style={dotColor(passwordRules.number)} /> One number
              </li>
              <li style={ruleColor(passwordRules.special)}>
                <span className="dot" style={dotColor(passwordRules.special)} /> One special character
              </li>
            </ul>
          </div>

          {/* STATE / CITY */}
          <div className="row">
            <div>
              <label>State</label>
              <select value={stateVal} onChange={(e)=>{setStateVal(e.target.value);setCityVal("");}}>
                <option value="">Select state</option>
                {Object.keys(stateCityMap).map(st=>(
                  <option key={st}>{st}</option>
                ))}
              </select>
            </div>
            <div>
              <label>City</label>
              <select
                value={cityVal}
                onChange={(e)=>setCityVal(e.target.value)}
                disabled={!stateVal}
              >
                <option value="">Select city</option>
                {stateCityMap[stateVal]?.map(c=>(
                  <option key={c}>{c}</option>
                ))}
              </select>
              {cityVal==="Other / Enter manually" && (
                <input
                  style={{marginTop:"8px"}}
                  placeholder="Enter city manually"
                  value={manualCity}
                  onChange={(e)=>setManualCity(e.target.value)}
                />
              )}
            </div>
          </div>

          {/* ZIP */}
          <div className="row">
            <div>
              <label>Zip Code</label>
              <input value={zip} onChange={handleZip} placeholder="6 digits" />
            </div>
          </div>

          {/* DOB + GENDER */}
          <div className="row">
            <div>
              <label>Date of Birth</label>
              <input 
                type="date" 
                value={dobVal} 
                onChange={(e) => setDobVal(e.target.value)} // 🛠️ Dynamic binding added
              />
            </div>
            <div>
              <label>Gender</label>
              <select 
                value={genderVal} 
                onChange={(e) => setGenderVal(e.target.value)} // 🛠️ Dynamic binding added
              >
                <option value="">-- Select --</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Others</option>
                <option value="-- Select --">Prefer not to say</option>
              </select>
            </div>
          </div>

          {/* TERMS */}
          <div className="terms">
            <input
              type="checkbox"
              checked={terms}
              onChange={(e)=>setTerms(e.target.checked)}
            />
            <span>
              I agree to the <a href="#">Terms & Conditions</a> and{" "}
              <a href="#">Privacy Policy</a>.
            </span>
          </div>

          <button className="btn-primary" type="submit">Sign Up</button>

          <div className="login">
            Already have an account?{" "}
            <span onClick={()=>window.location.href="/login"}>
              Login here
            </span>
          </div>
        </form>
      </div>
    </>
  );
}