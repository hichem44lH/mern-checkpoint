// User model - defines the structure of a user in the database
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  // User's name - required
  name: {
    type: String,
    required: true,
  },
  // User's email - required and unique
  email: {
    type: String,
    required: true,
    unique: true,
  },
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);