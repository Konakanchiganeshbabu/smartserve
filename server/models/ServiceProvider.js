const mongoose = require("mongoose");

const serviceProviderSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, lowercase: true, default: null },
    contactNumber: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    city: { type: String, required: true },
    area: { type: String, required: true },
    pincode: { type: String, default: "" },
    experience: { type: String, default: "" }, 
    description: { type: String, default: "" },
    skills: {
      type: [String],
      default: []
    },
    profileImage: { type: String, default: "" },
    rating: { type: Number, default: 0.0 },
    reviewsCount: { type: Number, default: 0 },
    completedJobsCount: { type: Number, default: 0 },
    totalEarnings: { type: Number, default: 0 },
    todayEarnings: { type: Number, default: 0 },
    isOnline: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("ServiceProvider", serviceProviderSchema);