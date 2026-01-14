const axios = require("axios");
const Weather = require("../models/weatherModel");
const WeatherRecord = require("../models/WeatherRecord");
const { ValidationError, NotFoundError } = require("../errors/customErrors");

const API_KEY = process.env.WEATHER_API_KEY?.trim();

async function getWeatherByCity(city) {
  if (!city) {
    throw new ValidationError("City name is required", "city");
  }

  try {
    const response = await axios.get(
      "https://api.openweathermap.org/data/2.5/weather",
      {
        params: {
          q: city,
          appid: API_KEY,
          units: "metric",
        },
      }
    );

    const weather = new Weather(response.data);

    // Save to MongoDB
    await WeatherRecord.create(weather);

    return weather;
  } catch (err) {
    if (err.response?.status === 404) {
      throw new NotFoundError("City");
    }
    throw err;
  }
}

async function getWeatherHistory() {
  return WeatherRecord.find().sort({ createdAt: -1 });
}

module.exports = {
  getWeatherByCity,
  getWeatherHistory,
};

// A service contains the actual logic of your application.

// • Validates input
// • Calls OpenWeather API
// • Converts response into model
// • Throws meaningful errors

// Service = kitchen.
// All the real work happens here.

// Service responsibilities

// • Business rules
// • Validation logic
// • External API calls
// • Database queries
// • Core decisions
