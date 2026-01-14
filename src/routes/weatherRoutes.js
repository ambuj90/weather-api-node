const express = require("express");
const router = express.Router();
const {
  getWeather,
  getWeatherLogs,
} = require("../controllers/weatherController");

router.get("/", getWeather);
router.get("/history", getWeatherLogs);

module.exports = router;
