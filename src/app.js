const express = require("express");
const { connectDB } = require("./config/db");
const cors = require("cors");
const authRoutes = require("./routes/auth.routes");
const inventoryRoutes = require("./routes/inventoryRoutes");

const app = express();

app.use(cors({
  origin: "http://localhost:5173", // or 5173 if Vite
  credentials: true,
}));

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/inventory", inventoryRoutes);

module.exports = app;
