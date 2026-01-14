class Weather {
  constructor(apiResponse) {
    this.city = apiResponse.name;
    this.temperature = apiResponse.main.temp;
    this.humidity = apiResponse.main.humidity;
    this.description = apiResponse.weather[0].description;
  }
}

module.exports = Weather;

// A model defines how your data looks.

// Model responsibilities

// • Define structure of data
// • Transform raw data
// • Hide external API format
// • Provide consistency

// • If OpenWeather changes its response
// • You update only the model
// • Controller and service stay untouched

// Model = plate.
// It defines how food is served, not how it’s cooked.
