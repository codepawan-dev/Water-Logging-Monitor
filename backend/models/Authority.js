const mongoose = require("mongoose");

const authoritySchema = new mongoose.Schema({
  name: { type: String, required: true },
  phno: { type: String, required: true },
  authority: { type: String, required: true },
  gmail: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model("Authority", authoritySchema);
