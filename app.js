const express = require("express");
const connectDB = require("./config/db");
const cors = require("cors");
const path = require('path');

const stuffRoutes = require("./routes/stuff");
const userRoutes = require("./routes/user");

const app = express();

app.use(express.json());

// Middleware to handle CORS
app.use(
    cors({
        origin: [, "http://localhost:4200"],
        methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
        credentials: true
    })
);

// connect database
connectDB();

app.use("/api/stuff", stuffRoutes);
app.use("/api/auth", userRoutes);
app.use("/images", express.static(path.join(__dirname, "images")));

module.exports = app;