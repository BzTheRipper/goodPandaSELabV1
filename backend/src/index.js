// Loads backend/.env into process.env. Must stay the first import so every other file sees the values.
import "dotenv/config";
import express from "express";
import authRoutes from "./routes/auth.routes.js";
import restaurantRoutes from "./routes/restaurant.routes.js";
import { connectDB } from "./lib/db.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import http from "http";
import { Server } from "socket.io";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const server = http.createServer(app);

const frontendPort = process.env.FRONTEND_PORT_ENV || process.env.FRONTEND_PORT || "3000";
const backendPort = process.env.BACKEND_PORT_ENV || process.env.PORT || "5000";
const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const frontendOrigin = process.env.FRONTEND_ORIGIN || `http://localhost:${frontendPort}`;

const allowedOrigins = [
  frontendOrigin,
  `http://192.168.31.96:${frontendPort}`,
  "https://goodpanda.onrender.com" // Update this if the URL changes
];

const io = new Server(server, {
  cors: {
    origin: allowedOrigins,
    credentials: true
  }
});

// Enables JSON request parsing
// Allows the Vite frontend to call the API.
app.use(cookieParser());
app.use(express.json());
app.use(cors({ origin: allowedOrigins, credentials: true }));

app.use('/api/auth', authRoutes);
app.use('/api/restaurants', restaurantRoutes);

// PRODUCTION SETTINGS
// Serves the built frontend
if (process.env.NODE_ENV === "production") {
  // We are in backend/src/
  // ../ moves to backend/
  // ../../ moves to root/
  const frontendPath = path.resolve(currentDirectory, "../../frontend/dist");

  app.use(express.static(frontendPath));

  app.get("*path", (req, res) => {
    res.sendFile(path.join(frontendPath, "index.html"));
  });
}

// Connect to the database first; accept requests only once it is ready.
// If the connection fails, explain why and stop instead of crashing later.
connectDB()
  .then(() => {
    server.listen(backendPort, "0.0.0.0", () => {
      console.log(`🚀 Server running on port ${backendPort}`);
    });
  })
  .catch((error) => {
    console.error("Unable to start GoodPanda API:", error.message);
    process.exitCode = 1;
  });
