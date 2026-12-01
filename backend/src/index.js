import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import authRoutes from "./routes/auth.route.js";
import { Server } from "socket.io";
import { connectDB } from "./lib/db.js";
import http from "http";
import cookieParser from "cookie-parser";

dotenv.config();

const app = express();
const server = http.createServer(app);
const backendPort = process.env.BACKEND_PORT_ENV || 5000;
const frontendPort = process.env.FRONTEND_PORT_ENV || 3000;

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

app.use(cookieParser());
app.use(express.json());
app.use(cors({
  origin: allowedOrigins,
  credentials: true
}));

app.use('/api/auth', authRoutes);

// 4. Listen on dynamic port
server.listen(backendPort, "0.0.0.0", () => {
  console.log(`🚀 Server running on port ${backendPort}`);
  connectDB();
});

connectDB();