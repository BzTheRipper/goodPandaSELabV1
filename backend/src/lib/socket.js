import http from "http";
import { Server } from "socket.io";
import "dotenv/config";
import express from "express";

const frontendPort = process.env.FRONTEND_PORT_ENV || process.env.FRONTEND_PORT || "3000";
const backendPort = process.env.BACKEND_PORT_ENV || process.env.PORT || "5000";
const frontendOrigin = `http://localhost:${frontendPort}`;

export const app = express();
export const server = http.createServer(app);

const allowedOrigins = [
  frontendOrigin,
  `http://192.168.31.96:${frontendPort}`,
  "https://goodpanda.onrender.com" // Update this if the URL changes
];

export const io = new Server(server, {
  cors: {
    origin: allowedOrigins,
    credentials: true
  }
});

const userSocketMap = {};

io.on("connection", (socket) => {
    console.log("A user connected", socket.id);

    const userId = socket.handshake.query.userId;
    if (userId) userSocketMap[userId] = socket.id;

    console.log("User Socket Map value: ", userSocketMap);

    // Broadcast the events to all the connected clients (SENDING to the frontend/src/store/useAuthStore.connetSocket)
    io.emit("getOnlineUsers", Object.keys(userSocketMap));

    socket.on("disconnect", () => {
        console.log("A user disconnected", socket.id);
        delete userSocketMap[userId];
        io.emit("getOnlineUsers", Object.keys(userSocketMap));
    })
})
