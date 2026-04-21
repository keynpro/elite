import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// Database
import db from "./models/index.js";

// Routes
import routes from "./routes/index.js";

// Middleware (optional global error handler)
import authMiddleware from "./middleware/auth.js";

dotenv.config();

const app = express();


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.get("/", (req, res) => {
  res.json({
    message: "School Management API is running 🚀",
  });
});


app.use("/api", routes);


app.use((err, req, res, next) => {
  console.error("Error:", err.message);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});


const PORT = process.env.PORT || 5000;

db.sequelize
  .sync({ alter: true })
  .then(() => {
    console.log("Database connected ✅");

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT} 🚀`);
    });
  })
  .catch((err) => {
    console.error("Database connection failed ❌:", err);
  });