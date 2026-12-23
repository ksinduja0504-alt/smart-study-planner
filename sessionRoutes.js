const express = require("express");
const mongoose = require("mongoose");
const StudySession = require("../models/StudySession");
const protect = require("../middleware/auth");

const router = express.Router();

// Every route below needs a logged-in user
router.use(protect);

const handleError = (err, res) => {
  if (err.name === "ValidationError") {
    const message = Object.values(err.errors).map((e) => e.message).join(", ");
    return res.status(400).json({ message });
  }
  if (err.name === "CastError") {
    return res.status(400).json({ message: "Invalid value or id" });
  }
  console.error(err);
  return res.status(500).json({ message: "Server error" });
};

// Reject malformed ids before hitting the database
const validId = (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: "Invalid session id" });
  }
  next();
};

// Only these fields can be set by the client (user is always taken from the token)
const pickFields = (body) => {
  const fields = {};
  ["subject", "topic", "studyDate", "duration", "reminderTime", "status"].forEach((key) => {
    if (body[key] !== undefined) fields[key] = body[key];
  });
  return fields;
};

// GET /api/sessions            -> all my sessions
// GET /api/sessions?date=YYYY-MM-DD -> my sessions on that day
router.get("/", async (req, res) => {
  try {
    const filter = { user: req.user._id };
    if (req.query.date) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(req.query.date)) {
        return res.status(400).json({ message: "date must be YYYY-MM-DD" });
      }
      filter.studyDate = new Date(req.query.date);
    }
    const sessions = await StudySession.find(filter).sort({ studyDate: 1, reminderTime: 1 });
    res.json(sessions);
  } catch (err) {
    handleError(err, res);
  }
});

// GET /api/sessions/:id
router.get("/:id", validId, async (req, res) => {
  try {
    const session = await StudySession.findOne({ _id: req.params.id, user: req.user._id });
    if (!session) return res.status(404).json({ message: "Session not found" });
    res.json(session);
  } catch (err) {
    handleError(err, res);
  }
});

// POST /api/sessions
router.post("/", async (req, res) => {
  try {
    const session = await StudySession.create({ ...pickFields(req.body), user: req.user._id });
    res.status(201).json(session);
  } catch (err) {
    handleError(err, res);
  }
});

// PUT /api/sessions/:id  (edit fields or toggle status)
router.put("/:id", validId, async (req, res) => {
  try {
    const session = await StudySession.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      pickFields(req.body),
      { new: true, runValidators: true }
    );
    if (!session) return res.status(404).json({ message: "Session not found" });
    res.json(session);
  } catch (err) {
    handleError(err, res);
  }
});

// DELETE /api/sessions/:id
router.delete("/:id", validId, async (req, res) => {
  try {
    const session = await StudySession.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!session) return res.status(404).json({ message: "Session not found" });
    res.json({ message: "Session deleted" });
  } catch (err) {
    handleError(err, res);
  }
});

module.exports = router;
