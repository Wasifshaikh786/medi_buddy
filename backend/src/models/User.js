const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    // 🔥 SIGNUP FORM SE ALLIGNED FIELDS
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    emailOrPhone: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    state: {
      type: String,
      required: true,
    },

    city: {
      type: String,
      required: true,
    },

    zipCode: {
      type: String,
      required: true,
      trim: true,
    },

    dob: {
      type: String, // String format safe rahega date format parsing ke liye
      required: true,
    },

    gender: {
      type: String,
      required: true,
      enum: ["Male", "Female", "Other", "-- Select --"], // Gender select choices
    },

    // 🔐 AUTH & VERIFICATION MATRIX
    otp: {
      type: String,
    },

    otpExpiry: {
      type: Date,
    },

    isVerified: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);