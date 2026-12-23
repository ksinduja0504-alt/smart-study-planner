const mongoose = require("mongoose");

const studySessionSchema = new mongoose.Schema(
  {
    subject: {
      type: String,
      required: [true, "Subject is required"],
      trim: true,
      maxlength: [60, "Subject is too long"],
    },
    topic: {
      type: String,
      required: [true, "Topic is required"],
      trim: true,
      maxlength: [100, "Topic is too long"],
    },
    // Saved as a Date (midnight UTC of the chosen day)
    studyDate: {
      type: Date,
      required: [true, "Study date is required"],
    },
    duration: {
      type: Number,
      required: [true, "Duration is required"],
      min: [1, "Duration must be greater than 0"],
    },
    // 24-hour "HH:MM"
    reminderTime: {
      type: String,
      required: [true, "Reminder time is required"],
      match: [/^([01]\d|2[0-3]):[0-5]\d$/, "Reminder time must be HH:MM"],
    },
    status: {
      type: String,
      enum: { values: ["Pending", "Completed"], message: "Status must be Pending or Completed" },
      default: "Pending",
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("StudySession", studySessionSchema);
