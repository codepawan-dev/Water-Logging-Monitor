const express = require("express");
const router = express.Router();
const User = require("../models/User");

// Register user
router.post("/login", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.json({ message: "User logged in successfully", user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Fetch all users
router.get("/", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

module.exports = router;
