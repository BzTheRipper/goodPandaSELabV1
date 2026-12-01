import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import { connectDB } from "./lib/db.js";
import authRoutes from "./routes/auth.routes.js";

dotenv.config();

const app = express();

// Enables JSON request parsing and allows the Vite frontend to call the API.
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use("/api/auth", authRoutes);

// Starts the API only after the database connection is ready.
const port = process.env.PORT || 5000;
connectDB()
  .then(() => {
    app.listen(port, () => console.log(`GoodPanda API listening on port ${port}`));
  })
  .catch((error) => {
    console.error("Unable to start GoodPanda API:", error.message);
    process.exitCode = 1;
  });
