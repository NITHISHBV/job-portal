const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: {
    type: String,
    enum: ["candidate", "employer", "admin"],
    default: "candidate"
  }
});

module.exports = mongoose.model("User", UserSchema);
