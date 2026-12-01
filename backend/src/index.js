import express from "express";
import authRoutes from "./routes/auth.routes.js";
import dotenv from "dotenv";
import { connectDB } from "./lib/db.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import http from "http";
import { Server } from "socket.io";
import User from "./models/user.model.js";
import path from "path";

dotenv.config();

const app = express();
const server = http.createServer(app);

const frontendPort = process.env.FRONTEND_PORT_ENV
const backendPort = process.env.BACKEND_PORT_ENV

const allowedOrigins = [
  `http://localhost:${frontendPort}`,
  `http://192.168.31.96:${frontendPort}`,
  "https://goodpanda.onrender.com" // Update this if your URL changes
];

const io = new Server(server, {
  cors: {
    origin: allowedOrigins,
    credentials: true
  }
});

// Enables JSON request parsing and allows the Vite frontend to call the API.
app.use(cookieParser());
app.use(express.json());
app.use(cors({ origin: allowedOrigins, credentials: true }));

app.use('/api/auth', authRoutes);

// 3. PRODUCTION SETTINGS
if (process.env.NODE_ENV === "production") {
  // We are in backend/src/
  // ../ moves to backend/
  // ../../ moves to root/
  const frontendPath = path.resolve(__dirname, "../../frontend/dist");

  app.use(express.static(frontendPath));

  app.get("*path", (req, res) => {
    res.sendFile(path.join(frontendPath, "index.html"));
  });
}

// 4. Listen on dynamic port
server.listen(backendPort, "0.0.0.0", () => {
  console.log(`🚀 Server running on port ${backendPort}`);
  connectDB();
});