const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();   // Load .env file

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(cors());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.log("❌ MongoDB connection error:", err));

// Routes
const patientRoutes = require("./routes/patientRoutes");
app.use("/patients", patientRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("Hospital Patient Management API is running 🏥🚀");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
