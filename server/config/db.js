const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
      throw new Error("❌ MONGODB_URI is missing in your .env file");
    }

    // Connect to MongoDB
    const conn = await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 10000, // 10s timeout for initial connection
    });

    console.log("✅ MongoDB Connection Successful!");
    console.log(`🌍 Host: ${conn.connection.host}`);
    console.log(`📦 Database: ${conn.connection.name}`);

    // Monitor connection events
    mongoose.connection.on("disconnected", () => {
      console.warn("⚠️ MongoDB Disconnected. Attempting to reconnect...");
    });

    mongoose.connection.on("reconnected", () => {
      console.log("🔄 MongoDB Reconnected Successfully!");
    });

    mongoose.connection.on("error", (err) => {
      console.error("❌ MongoDB Error:", err.message);
    });
  } catch (error) {
    console.error("🚨 MongoDB Connection Failed:", error.message);
    console.log("🔁 Retrying connection in 5 seconds...");
    setTimeout(connectDB, 5000); // Retry after 5 seconds
  }
};

module.exports = connectDB;
