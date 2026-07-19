const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/authMiddleware"); // Ensure this path matches your dynamic JWT middleware component

const {
  register,
  verifyOtp,
  login,
  forgotPassword,
  resetPassword,
  verifyForgotOtp,
  getProfile // 🛠️ Loaded newly declared controller tracking module
} = require("../controllers/authController");

// REGISTER + VERIFY
router.post("/register", register);
router.post("/verify-otp", verifyOtp);

// LOGIN
router.post("/login", login);

// FORGOT PASSWORD
router.post("/forgot-password", forgotPassword);

// RESET PASSWORD
router.post("/reset-password", resetPassword);
router.post("/verify-forgot-otp", verifyForgotOtp);

// PROFILE (NEW)
// 🔐 Securing the endpoint with JWT validation layer maps
router.get("/profile", verifyToken, getProfile);

module.exports = router;