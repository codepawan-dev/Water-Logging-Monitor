const path = require("path");
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const connectDB = require("./config/db");

const userRoutes = require("./routes/userRoutes");
const authorityRoutes = require("./routes/authorityRoutes");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// DB
connectDB();

// ✅ Serve frontend first
app.use(express.static(path.join(__dirname, "../frontend")));

// API routes
app.use("/api/users", userRoutes);
app.use("/api/authorities", authorityRoutes);

// Default route → index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
