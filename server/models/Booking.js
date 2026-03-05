const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  providerId: { type: mongoose.Schema.Types.ObjectId, ref: 'ServiceProvider', required: true },
  serviceName: { type: String, required: true },
  description: { type: String, required: true },
  urgency: { type: String, enum: ['Urgent', 'Regular'], default: 'Regular' },
  status: { type: String, enum: ['Pending', 'Accepted', 'Completed', 'Cancelled'], default: 'Pending' },
  amount: { type: Number, default: 0 },
  bookingDate: { type: Date, default: Date.now },
  isReviewed: { type: Boolean, default: false } 
}, { timestamps: true });

module.exports = mongoose.model("Booking", bookingSchema);