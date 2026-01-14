const {
  getWeatherByCity,
  getWeatherHistory,
} = require("../services/weatherService");

async function getWeather(req, res, next) {
  try {
    const { city } = req.query;
    const weather = await getWeatherByCity(city);
    res.json(weather);
  } catch (err) {
    next(err);
  }
}

async function getWeatherLogs(req, res, next) {
  try {
    const history = await getWeatherHistory();
    res.json(history);
  } catch (err) {
    next(err);
  }
}

module.exports = { getWeather, getWeatherLogs };

// • Reads city from query
// • Calls service
// • Sends JSON
// • Passes errors to middleware

// Controller responsibilities

// • Read request data (params, query, body)
// • Call the service
// • Send response
// • Forward errors

// What controllers should NOT do

// • No business rules
// • No database logic
// • No external API calls
