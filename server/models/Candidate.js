const mongoose = require("mongoose");

// Candidate Schema
const candidateSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Candidate name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    positionApplied: {
      type: String,
      required: [true, "Position applied for is required"],
    },
    resumeUrl: {
      type: String,
      default: "",
    },
    experience: {
      type: Number,
      default: 0,
    },
    skills: [
      {
        type: String,
        trim: true,
      },
    ],
    status: {
      type: String,
      enum: ["Pending", "Interviewed", "Selected", "Rejected"],
      default: "Pending",
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt
  }
);

// Export model
module.exports = mongoose.model("Candidate", candidateSchema);
