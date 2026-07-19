import { BrowserRouter, Routes, Route } from "react-router-dom";
import ForgotOtp from "./pages/ForgotOtp";
import ResetPassword from "./pages/ResetPassword";


import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import Dashboard from "./pages/Dashboard";
import VerifyOtp from "./pages/VerifyOtp"; // 🔹 NEW IMPORT


function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* HOME PAGE – sabse pehle open hoga */}
        <Route path="/" element={<Home />} />

        {/* AUTH PAGES */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-otp" element={<VerifyOtp />} /> {/* 🔹 NEW ROUTE */}
        <Route path="/forgot" element={<ForgotPassword />} />
        <Route path="/forgot-otp" element={<ForgotOtp />} />
        <Route path="/reset-password" element={<ResetPassword />} />


        

        {/* AFTER LOGIN */}
        <Route path="/dashboard" element={<Dashboard />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;