const mongoose = require("mongoose");

const JobSchema = new mongoose.Schema({
  title: String,
  description: String,
  skills: [String],
  company: String,
  postedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  approved: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model("Job", JobSchema);
