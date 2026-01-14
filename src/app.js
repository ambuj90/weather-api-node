require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

const app = express();

// Connect database
connectDB();

app.use(express.json());

// Routes
const weatherRoutes = require("./routes/weatherRoutes");
app.use("/weather", weatherRoutes);

// Home
app.get("/", (req, res) => {
  res.send("Weather API is running");
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("ERROR:", err.message);

  res.status(err.statusCode || 500).json({
    success: false,
    error: err.name || "Error",
    message: err.message,
    field: err.field || null,
  });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
