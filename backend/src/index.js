import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { Server } from "socket.io";
import { connectDB } from "./lib/db.js";
import authRoutes from "./routes/auth.routes.js";

dotenv.config();

const app = express();

// Enables JSON request parsing and allows the Vite frontend to call the API.
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

// Starts the API only after the database connection is ready.
const port = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(port, () => console.log(`GoodPanda API listening on port ${port}`));
});
