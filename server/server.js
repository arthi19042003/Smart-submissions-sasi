// ================================
// Smart Submissions Server
// ================================
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db"); // MongoDB connection

const app = express();

// ================================
// Connect to MongoDB
// ================================
connectDB(); // Connect to MongoDB before loading routes

// ================================
// Middleware
// ================================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ================================
// Routes (8 Dashboards + Profile)
// ================================
app.use("/api/inbox", require("./routes/inbox"));
app.use("/api/positions", require("./routes/positions"));
app.use("/api/resumes", require("./routes/resumes"));
app.use("/api/candidates", require("./routes/candidates"));
app.use("/api/interviews", require("./routes/interviews"));
app.use("/api/onboarding", require("./routes/onboarding"));
app.use("/api/po", require("./routes/po"));
app.use("/api/dashboard", require("./routes/dashboard"));
app.use("/api/profile", require("./routes/profile"));

// ================================
// Health Check
// ================================
app.get("/api/health", (req, res) =>
  res.json({ status: "ok", now: new Date().toISOString() })
);

// ================================
// 404 Handler
// ================================
app.use((req, res, next) => {
  res.status(404).json({ message: "Route not found" });
});

// ================================
// Global Error Handler
// ================================
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Server Error", error: err.message });
});

// ================================
// Start Server
// ================================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Smart Submissions Server running on port ${PORT}`)
);
