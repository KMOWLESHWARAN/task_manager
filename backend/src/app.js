const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const taskRoutes = require("./routes/tasks");

const app = express();

app.use(cors());
app.use(express.json());

// Health check endpoint (used by Docker HEALTHCHECK & CI/CD smoke tests)
app.get("/api/health", (req, res) => {
  const dbState = mongoose.connection.readyState === 1 ? "connected" : "disconnected";
  res.status(200).json({
    status: "ok",
    service: "mern-devops-backend",
    database: dbState,
    timestamp: new Date().toISOString()
  });
});

app.use("/api/tasks", taskRoutes);

module.exports = app;
