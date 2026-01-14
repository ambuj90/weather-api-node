const mongoose = require("mongoose");

const weatherSchema = new mongoose.Schema(
  {
    city: {
      type: String,
      required: true,
    },
    temperature: Number,
    humidity: Number,
    description: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("WeatherRecord", weatherSchema);
