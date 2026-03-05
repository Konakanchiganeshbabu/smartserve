const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      lowercase: true,
      default: null
    },
    contactNumber: {
      type: String,
      required: true,
      unique: true
    },
    password: {
      type: String,
      required: true
    },
    // New Fields
    city: { type: String, default: "" },
    area: { type: String, default: "" },
    pincode: { type: String, default: "" },
    profileImage: { 
      type: String, 
      default: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSU_IemZ4TOoh0AMNzxxh9V7pf53Qjc-Jfuxg&s" 
    },
    bookingsCount: { type: Number, default: 0 }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("User", userSchema);