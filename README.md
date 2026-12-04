# Weather API (Node.js + Express + MongoDB)

A small REST API that fetches **live weather by city** from OpenWeatherMap, saves every lookup to MongoDB, and returns the search history. It uses an **MVC structure** with custom error classes.

![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB_Atlas-47A248?logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-880000)

## Endpoints

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/weather?city=Delhi` | Live weather for a city (from OpenWeatherMap), saved to MongoDB |
| `GET` | `/weather/history` | Previously fetched weather records |

Errors are returned as JSON from a central error handler. `ValidationError` (for example a missing `city`) and `NotFoundError` map to the right HTTP status codes.

## Architecture

```mermaid
flowchart LR
  C[Client] --> R[routes/weatherRoutes] --> CT[controllers/weatherController]
  CT --> S[services/weatherService] -->|axios| OW[OpenWeatherMap API]
  CT --> M[models/WeatherRecord] --> DB[(MongoDB Atlas)]
```

```
src/
├── app.js                  Express app, routes, error handler
├── config/db.js            Mongoose connection
├── routes/weatherRoutes.js
├── controllers/weatherController.js
├── services/weatherService.js
├── models/                 WeatherRecord, weatherModel
└── errors/customErrors.js  ValidationError, NotFoundError
```

## Setup

```bash
npm install
# .env
#   MONGO_URI=mongodb+srv://<user>:<password>@<cluster>/weather
#   WEATHER_API_KEY=<your OpenWeatherMap key>
#   PORT=3000
node src/app.js
```

---

Built by [Ambuj Sharma](https://ambujsharma.com) · [LinkedIn](https://www.linkedin.com/in/ambuj-sharma-213a7663/)
