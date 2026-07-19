const User = require("../models/User");
const bcrypt = require("bcryptjs");
const sendEmail = require("../utils/sendEmail");
const jwt = require("jsonwebtoken");

/* ================= REGISTER ================= */
exports.register = async (req, res) => {
  try {
    console.log("📥 [DEBUG REGISTER LOG] Frontend Payload received:", req.body);

    // 🛠️ FRONTEND KEY LAYER SYNCING MATRIX
    // Agar frontend se email, name ya dob alag naam se bhi aaye, toh system capture kar lega
    const fullName = req.body.fullName || req.body.name;
    const targetEmail = req.body.emailOrPhone || req.body.email;
    const password = req.body.password;
    const state = req.body.state;
    const city = req.body.city;
    const zipCode = req.body.zipCode || req.body.zip;
    const dob = req.body.dob || req.body.dateOfBirth;
    const gender = req.body.gender;

    // Strict parameter payload extraction validation guardrail
    if (!targetEmail || !password) {
      return res.status(400).json({ message: "Email/Phone and Password are required fields." });
    }

    const existingUser = await User.findOne({ emailOrPhone: targetEmail });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists with this Email/Phone" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

    // Mongoose insertion document assembly wrapper logic
    const newUserPayload = {
      fullName: fullName || "User",
      emailOrPhone: targetEmail,
      password: hashedPassword,
      state: state || "Not Specified",
      city: city || "Not Specified",
      zipCode: zipCode || "000000",
      dob: dob || "Not Specified",
      gender: gender && gender !== "-- Select --" ? gender : "Male",
      otp,
      otpExpiry,
      isVerified: false
    };

    console.log("💾 [DEBUG REGISTER LOG] Attempting to save user to MongoDB:", newUserPayload);

    // Saving records inside structural collection data trees
    await User.create(newUserPayload);

    // Safe email trigger interlock layer
    if (targetEmail.includes("@")) {
      try {
        await sendEmail(
          targetEmail,
          "MediBuddy Email Verification",
          `Your OTP is ${otp}. Valid for 10 minutes.`
        );
      } catch (mailError) {
        console.error("🚨 SMTP SendEmail verification logic failed:", mailError.message);
      }
    }

    console.log(`\n🩺 [REGISTRATION SUCCESS] Generated Sign-Up OTP for ${targetEmail} is: ${otp}\n`);

    return res.status(200).json({ message: "OTP sent successfully" });

  } catch (error) {
    // 🔥 VERY IMPORTANT: Yeh line aapke backend nodemon command window me exact line error message print karegi!
    console.error("💥 CRITICAL DATABASE INSERTION CRASH ERROR DETAILS:", error);
    
    return res.status(500).json({ 
      message: "Server error", 
      errorDetails: error.message // Sending error description to preview screen temporarily for quick dynamic validation
    });
  }
};

/* ================= VERIFY OTP ================= */
exports.verifyOtp = async (req, res) => {
  try {
    const { email, emailOrPhone, otp } = req.body;
    const targetEmail = emailOrPhone || email;

    const user = await User.findOne({ emailOrPhone: targetEmail });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.isVerified) {
      return res.status(400).json({ message: "User already verified" });
    }

    if (user.otp !== otp.trim()) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    if (user.otpExpiry < new Date()) {
      return res.status(400).json({ message: "OTP expired" });
    }

    user.isVerified = true;
    user.otp = undefined;
    user.otpExpiry = undefined;
    await user.save();

    return res.status(200).json({ message: "Email verified successfully" });

  } catch (error) {
    console.error("Verify OTP error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

/* ================= LOGIN ================= */
exports.login = async (req, res) => {
  try {
    const { email, emailOrPhone, password } = req.body;
    const targetEmail = emailOrPhone || email;

    const user = await User.findOne({ emailOrPhone: targetEmail });
    if (!user) {
      return res.status(404).json({ message: "Account not found. Please register." });
    }

    if (!user.isVerified) {
      return res.status(403).json({ message: "Please verify your email first." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Wrong password." });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.status(200).json({ message: "Login successful", token });

  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

/* ================= FORGOT PASSWORD ================= */
exports.forgotPassword = async (req, res) => {
  try {
    const { email, emailOrPhone } = req.body;
    const targetEmail = emailOrPhone || email;

    const user = await User.findOne({ emailOrPhone: targetEmail });
    if (!user) {
      return res.status(404).json({ message: "Account not found with this email" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

    user.otp = otp;
    user.otpExpiry = otpExpiry;
    await user.save();

    if (targetEmail.includes("@")) {
      try {
        await sendEmail(
          targetEmail,
          "MediBuddy Password Reset OTP",
          `Your OTP is ${otp}. Valid for 10 minutes.`
        );
      } catch (mailError) {
        console.error("🚨 Forgot password SMTP error bypassed safely.");
      }
    }

    console.log(`\n🔑 [FORGOT PASSWORD TEST LOGS] Generated Reset OTP for ${targetEmail} is: ${otp}\n`);

    return res.status(200).json({ message: "OTP sent to registered email" });

  } catch (err) {
    console.error("Forgot password flow crash:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

/* ================= VERIFY FORGOT OTP ================= */
exports.verifyForgotOtp = async (req, res) => {
  try {
    const { email, emailOrPhone, otp } = req.body;
    const targetEmail = emailOrPhone || email;

    const user = await User.findOne({ emailOrPhone: targetEmail });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const cleanOtp = otp.replace(/\s+/g, "");

    if (user.otp !== cleanOtp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    if (user.otpExpiry < new Date()) {
      return res.status(400).json({ message: "OTP expired" });
    }

    return res.status(200).json({ message: "OTP verified successfully" });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};

/* ================= RESET PASSWORD ================= */
exports.resetPassword = async (req, res) => {
  try {
    const { email, emailOrPhone, password } = req.body;
    const targetEmail = emailOrPhone || email;
    
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!passwordRegex.test(password)) {
      return res.status(400).json({
        message: "Password must be at least 8 characters long and include uppercase, lowercase, number, and special character",
      });
    }

    const user = await User.findOne({ emailOrPhone: targetEmail });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    user.password = hashedPassword;
    
    user.otp = undefined;
    user.otpExpiry = undefined;
    await user.save();

    return res.status(200).json({ message: "Password reset successful" });

  } catch (error) {
    console.error("Reset password error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

/* ================= GET USER PROFILE ================= */
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    return res.status(200).json({
      success: true,
      user: {
        fullName: user.fullName,
        emailOrPhone: user.emailOrPhone,
        state: user.state,
        city: user.city,
        zipCode: user.zipCode,
        dob: user.dob,
        gender: user.gender
      }
    });
  } catch (error) {
    console.error("Get Profile data pipeline error:", error);
    return res.status(500).json({ success: false, message: "Server internal validation error" });
  }
};