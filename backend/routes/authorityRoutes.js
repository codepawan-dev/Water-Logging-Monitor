const express = require("express");
const router = express.Router();
const Authority = require("../models/Authority");

// Register authority
router.post("/login", async (req, res) => {
  try {
    const authority = new Authority(req.body);
    await authority.save();
    res.json({ message: "Authority logged in successfully", authority });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Fetch all authorities
router.get("/", async (req, res) => {
  const authorities = await Authority.find();
  res.json(authorities);
});

module.exports = router;
