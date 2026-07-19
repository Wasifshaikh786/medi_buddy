const express = require("express");
const cors = require("cors");
const multer = require("multer");
require("dotenv").config();

const upload = multer({
  dest: "uploads/"
});

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const chatRoutes = require("./routes/chatRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect MongoDB
connectDB();

// REGISTER AUTH ROUTES HERE ➔ ✅ FIXED THE 404 ERROR
app.use("/api/auth", authRoutes);

// Register Chat/ML routes
app.use("/api", chatRoutes);

// Image Analysis Route (Cleaned up duplicate)
app.post("/api/analyze-image", upload.single("image"), async (req, res) => {
  try {
    console.log("📷 Image Received");
    console.log(req.file);

    res.json({
      success: true,
      message: "📷 Image uploaded successfully. Analysis coming soon."
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "Image analysis failed."
    });
  }
});

// Test route
app.get("/ping", (req, res) => {
  res.json({ message: "Backend + MongoDB + ML working ✅" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});