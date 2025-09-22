const express = require("express");
const axios = require("axios");
const router = express.Router();

const OPENWEATHER_KEY = "YOUR_API_KEY_HERE"; // replace with your key

// GET weather by city
router.get("/:city", async (req, res) => {
  const city = req.params.city;
  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${OPENWEATHER_KEY}&units=metric`
    );
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch weather" });
  }
});

module.exports = router;