const express = require("express");
const mongoose = require("mongoose");
const Movie = require("./models/Movie");

const app = express();
app.use(express.json());

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/movieWatchlist")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ MongoDB Error:", err));

// Root route
app.get("/", (req, res) => {
  res.send("Movie Watchlist Backend Running!");
});

// Save movie route
app.post("/movies", async (req, res) => {
  try {
    const movie = new Movie(req.body);
    await movie.save();

    res.status(201).json({ message: "Movie saved successfully!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all movies route
app.get("/movies", async (req, res) => {
  try {
    const movies = await Movie.find();
    res.json(movies);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start server
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});

app.get("/movies", async (req, res) => {
  try {
    const movies = await Movie.find();
    res.json(movies);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
