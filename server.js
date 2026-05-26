const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");

dotenv.config();
connectDB();

const app = express();
// Middlewares
app.use(express.json());
app.use(cors());

app.use(logger);

// Debug middleware
app.use((req, res, next) => {
  console.log(`[DEBUG] ${req.method} ${req.path}`);
  next();
});

// Routes
console.log("[STARTUP] Loading auth routes...");
const authRoutes = require("./routes/authRoutes");
console.log("[STARTUP] Auth routes loaded, mounting...");
app.use("/api/auth", authRoutes);

console.log("[STARTUP] Loading feedback routes...");
const feedbackRoutes = require("./routes/feedbackRoutes");
console.log("[STARTUP] Feedback routes loaded, mounting...");
app.use("/api/feedback", feedbackRoutes);
// Home Route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Feedback Tracker API Running"
  });
});
// Error Middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});