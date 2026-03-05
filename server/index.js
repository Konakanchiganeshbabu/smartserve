require("dotenv").config();

const dns = require("dns");
if (process.env.NODE_ENV === "development") {
  dns.setServers(["8.8.8.8", "8.8.4.4"]);
}

const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cors = require("cors");

const User = require("./models/User");
const ServiceProvider = require("./models/ServiceProvider");
const Booking = require("./models/Booking");
const Review = require("./models/Review");

const app = express();
app.use(cors());
app.use(express.json());


// --------------------
// Test route
// --------------------
app.get("/", (req, res) => {
  res.send("SmartServe backend is running 🚀");
});


// --------------------
// MongoDB connection
// --------------------
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error);
  });


// --------------------
// JWT Middleware
// --------------------
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Invalid JWT Token" });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, payload) => {
    if (err) return res.status(401).json({ message: "Invalid JWT Token" });

    req.user = payload;
    next();
  });
};


// =====================================================
// USER ROUTES
// =====================================================

// --------------------
// User Signup
// --------------------
app.post("/users/signup", async (req, res) => {
  try {
    const { name, contactNumber, email, password } = req.body;

    const existingUser = await User.findOne({ contactNumber });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      contactNumber,
      email,
      password: hashedPassword,
    });

    await newUser.save();

    res.status(201).json({ message: "User created successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
});


// --------------------
// User Login
// --------------------
app.post("/users/login", async (req, res) => {
  try {
    const { contactNumber, password } = req.body;

    const user = await User.findOne({ contactNumber });

    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const payload = { id: user._id, role: "user" };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({ smartserve_token: token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
});


// Get User Profile
app.get("/users/profile", authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});

// Update User Profile (Patch only filled fields)
app.put("/users/update-profile", authenticateToken, async (req, res) => {
  try {
    const updateData = {};
    const fields = ["name", "email", "contactNumber", "city", "area", "pincode"];
    
    fields.forEach(field => {
      if (req.body[field] !== undefined && req.body[field] !== "") {
        updateData[field] = req.body[field];
      }
    });

    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      { $set: updateData },
      { new: true }
    ).select("-password");

    res.json({ message: "Profile updated successfully", data: updatedUser });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});

// --------------------
// Get All Bookings for a User
// --------------------
app.get("/user/bookings", authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const bookings = await Booking.find({ userId })
      // ADD 'contactNumber' HERE 👇
      .populate("providerId", "name profileImage contactNumber") 
      .sort({ bookingDate: -1 });

    res.json(bookings);
  } catch (error) {
    console.error("Fetch Bookings Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
});


// =====================================================
// SERVICE PROVIDER ROUTES
// =====================================================

// --------------------
// Provider Signup
// --------------------
app.post("/providers/signup", async (req, res) => {
  try {
    const {
      name,
      contactNumber,
      email,
      password,
      city,
      area,
      profileImage,
    } = req.body;

    const existingProvider = await ServiceProvider.findOne({ contactNumber });

    if (existingProvider) {
      return res.status(400).json({ message: "Service provider already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const newProvider = new ServiceProvider({
      name,
      contactNumber,
      email,
      password: hashedPassword,
      city,
      area,
      profileImage: profileImage || "",
      services: [],
    });

    await newProvider.save();

    res.status(201).json({ message: "Service Provider created successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
});


// --------------------
// Provider Login
// --------------------
app.post("/providers/login", async (req, res) => {
  try {
    const { contactNumber, password } = req.body;

    const provider = await ServiceProvider.findOne({ contactNumber });

    if (!provider) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, provider.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const payload = { id: provider._id, role: "provider" };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({ smartserve_token: token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
});


// --------------------
// Update Provider Skills
// --------------------
app.put("/providers/update-skills", authenticateToken, async (req, res) => {
  try {
    // 1. Verify user is a provider
    if (req.user.role !== "provider") {
      return res.status(403).json({ message: "Only providers can update skills" });
    }

    const { skills } = req.body; 
    
    const updatedProvider = await ServiceProvider.findByIdAndUpdate(
      req.user.id,
      { skills: skills }, // Make sure your Schema has 'skills' as an Array
      { new: true } // returns the updated document
    );

    if (!updatedProvider) {
      return res.status(404).json({ message: "Provider not found" });
    }

    res.json({ 
      message: "Skills updated successfully", 
      skills: updatedProvider.skills 
    });
  } catch (error) {
    console.error("DB Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
});


// Get Providers Profile Data
// Replace your existing /providers/profile route with this:
app.get("/providers/profile", authenticateToken, async (req, res) => {
  try {
    const providerId = req.user.id;
    
    // 1. Get the provider basic info
    const provider = await ServiceProvider.findById(providerId).select("-password");
    if (!provider) return res.status(404).json({ message: "Provider not found" });

    // 2. Calculate Today's Earnings dynamically
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const endOfToday = new Date();
    endOfToday.setHours(23, 59, 59, 999);

    const todayBookings = await Booking.find({
      providerId: providerId,
      status: "Completed",
      updatedAt: { $gte: startOfToday, $lte: endOfToday }
    });

    const calculatedTodayEarnings = todayBookings.reduce((sum, booking) => sum + (booking.amount || 0), 0);

    // 3. Convert mongoose doc to plain object to add dynamic fields
    const providerObj = provider.toObject();
    providerObj.todayEarnings = calculatedTodayEarnings; // Override with fresh calculation

    res.json(providerObj);
  } catch (error) {
    console.error("Profile Fetch Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
});


// Update Profile Data (Patch only filled fields)
app.put("/providers/update-profile", authenticateToken, async (req, res) => {
  try {
    const updateData = {};
    const fields = ["name", "email", "contactNumber", "city", "area", "pincode", "experience", "description"];
    
    // Only add fields to updateData if they are provided in req.body
    fields.forEach(field => {
      if (req.body[field] !== undefined && req.body[field] !== "") {
        updateData[field] = req.body[field];
      }
    });

    const updatedProvider = await ServiceProvider.findByIdAndUpdate(
      req.user.id,
      { $set: updateData },
      { new: true }
    ).select("-password");

    res.json({ message: "Profile updated successfully", data: updatedProvider });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});


// --------------------
// Get Providers by Skill & Location Match
// --------------------
app.get("/providers/match/:serviceName", authenticateToken, async (req, res) => {
  try {
    const { serviceName } = req.params;
    
    // 1. Get the current User's location from the database
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    // 2. Find providers who match the skill AND (City OR Area OR Pincode)
    const providers = await ServiceProvider.find({
      $and: [
        { skills: { $in: [serviceName] } }, // Must have the skill
        {
          $or: [
            { city: user.city },
            { area: user.area },
            { pincode: user.pincode }
          ]
        }
      ]
    }).select("-password");

    res.json(providers);
  } catch (error) {
    console.error("Matching Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
});


// --------------------
// Create a New Booking
// --------------------
app.post("/bookings/create", authenticateToken, async (req, res) => {
  try {
    const { providerId, serviceName, description, urgency } = req.body;
    const userId = req.user.id; // From authenticateToken middleware

    // Basic validation
    if (!providerId || !serviceName || !description) {
      return res.status(400).json({ message: "Missing required booking details" });
    }

    const newBooking = new Booking({
      userId,
      providerId,
      serviceName,
      description,
      urgency,
      status: "Pending"
    });

    await newBooking.save();
    res.status(201).json({ message: "Booking successful!", booking: newBooking });
  } catch (error) {
    console.error("Booking Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

// --------------------
// Cancel a Booking (Update Status)
// --------------------
app.patch("/bookings/cancel/:id", authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    // Optional: Check if the booking belongs to the requesting user
    const updatedBooking = await Booking.findOneAndUpdate(
      { _id: id, userId: req.user.id }, 
      { $set: { status: "Cancelled" } },
      { new: true }
    );

    if (!updatedBooking) {
      return res.status(404).json({ message: "Booking not found or unauthorized" });
    }

    res.json({ message: "Booking cancelled successfully", booking: updatedBooking });
  } catch (error) {
    console.error("Cancel Booking Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
});


// --------------------
// Get Bookings for a Provider (with Pagination & Filter)
// --------------------
app.get("/provider/bookings", authenticateToken, async (req, res) => {
  try {
    const providerId = req.user.id;
    const { viewType, page = 1, limit = 6 } = req.query;
    
    let query = { providerId };

    // If 'today', filter bookings from 00:00 to 23:59 of current day
    if (viewType === "today") {
      const start = new Date();
      start.setHours(0, 0, 0, 0);
      const end = new Date();
      end.setHours(23, 59, 59, 999);
      query.createdAt = { $gte: start, $lte: end };
    }

    const total = await Booking.countDocuments(query);
    const bookings = await Booking.find(query)
      .populate("userId", "name contactNumber")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({
      bookings,
      total,
      currentPage: Number(page),
      totalPages: Math.ceil(total / limit)
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});

// --------------------
// Update Booking Status (Accept/Decline)
// --------------------
app.patch("/bookings/status/:id", authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // "Accepted" or "Declined"

    const updatedBooking = await Booking.findOneAndUpdate(
      { _id: id, providerId: req.user.id },
      { $set: { status: status } },
      { new: true }
    );

    if (!updatedBooking) return res.status(404).json({ message: "Booking not found" });

    res.json(updatedBooking);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});



// --------------------
// Complete Booking and Update Provider Earnings
// --------------------
app.patch("/bookings/complete/:id", authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { paidAmount } = req.body; 
    const providerId = req.user.id;
    const amountReceived = Number(paidAmount) || 0;

    // 1. Update the Booking
    const booking = await Booking.findOneAndUpdate(
      { _id: id, providerId: providerId },
      { $set: { status: "Completed", amount: amountReceived } },
      { new: true }
    );

    if (!booking) return res.status(404).json({ message: "Booking not found" });

    // 2. Update Provider Earnings
    const updatedProvider = await ServiceProvider.findByIdAndUpdate(
      providerId,
      {
        $inc: { 
          todayEarnings: amountReceived, 
          totalEarnings: amountReceived,
          completedJobsCount: 1 
        }
      },
      { new: true } 
    );

    res.json({ message: "Job completed", booking, earnings: updatedProvider.totalEarnings });
  } catch (error) {
    console.error("Update Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
});


// --------------------
// Submit Review and Update Booking
// --------------------
app.post("/bookings/review", authenticateToken, async (req, res) => {
  try {
    const { bookingId, providerId, rating, review } = req.body;
    const userId = req.user.id;

    // 1. Save the new review
    const newReview = new Review({ bookingId, userId, providerId, rating, review });
    await newReview.save();

    // 2. Mark booking as reviewed so they can't review twice
    await Booking.findByIdAndUpdate(bookingId, { $set: { isReviewed: true } });

    // 3. RECALCULATE: Get all reviews for this specific provider
    const allReviews = await Review.find({ providerId });
    const reviewsCount = allReviews.length;
    const avgRating = reviewsCount > 0 
        ? Number((allReviews.reduce((sum, r) => sum + r.rating, 0) / reviewsCount).toFixed(1)) 
        : 0;

    // 4. Update the Provider with the new REAL-TIME stats
    await ServiceProvider.findByIdAndUpdate(providerId, {
      $set: { 
        rating: avgRating, 
        reviewsCount: reviewsCount 
      }
    });

    res.status(201).json({ message: "Review stored and rating updated!" });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});

// Get the most recent active (Accepted) job for a provider
app.get("/provider/active-job", authenticateToken, async (req, res) => {
  try {
    const providerId = req.user.id;

    // Find the latest booking that is 'Accepted'
    const activeJob = await Booking.findOne({ 
      providerId: providerId, 
      status: "Accepted" 
    })
    .populate("userId", "name contactNumber city area") // Get customer details
    .sort({ createdAt: -1 }); // Get the most recent one

    if (!activeJob) {
      return res.status(200).json(null); // No active jobs
    }

    res.json(activeJob);
  } catch (error) {
    console.error("Active Job Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

// --------------------
// Get All Reviews for the Logged-in Provider
// --------------------
app.get("/providers/reviews", authenticateToken, async (req, res) => {
  try {
    const providerId = req.user.id;

    // 1. Find reviews where providerId matches the logged-in provider
    // 2. .populate("userId", "name") gets the customer's name from the User collection
    const reviews = await Review.find({ providerId })
      .populate("userId", "name") 
      .sort({ createdAt: -1 }); // Show newest first

    res.json(reviews);
  } catch (error) {
    console.error("Fetch Reviews Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

// --------------------
// PORT
// --------------------
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});