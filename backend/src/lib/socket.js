// socket.js
import http from "http";
import { Server } from "socket.io";
import express from "express";
import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import User from "../models/user.model.js";
import Message from "../models/message.model.js";
import bcrypt from "bcryptjs";
import Drone from "../models/drone.model.js";
import "dotenv/config";

const frontendPort = process.env.FRONTEND_PORT_ENV || process.env.FRONTEND_PORT || "3000";
const backendPort = process.env.BACKEND_PORT_ENV || process.env.PORT || "5000";
const frontendOrigin = `http://localhost:${frontendPort}`;

export const app = express();
export const server = http.createServer(app);

const allowedOrigins = [
  frontendOrigin,
  `http://192.168.31.96:${frontendPort}`,
  "https://goodpandaselab.onrender.com" // Update this if the URL changes
];

export const io = new Server(server, {
  cors: {
    origin: allowedOrigins,
    credentials: true
  }
});

// Reads the cookies of every socket connection, so the check below can find the "jwt" login cookie.
io.engine.use(cookieParser());

// Lets a socket connect only if its login cookie is valid, like protectRoute does for normal requests.
io.use(async (socket, next) => {
  try {
    // Drone হলে cookie না, email/password দিয়ে যাচাই
    const { droneEmail, dronePassword } = socket.handshake.auth || {};
    if (droneEmail) {
      const drone = await Drone.findOne({ email: droneEmail.toLowerCase() }).select("+passwordHash");
      if (!drone || !(await bcrypt.compare(dronePassword || "", drone.passwordHash))) {
        return next(new Error("Drone login failed"));
      }
      socket.drone = drone;
      return next();
    }
    const token = socket.request.cookies?.jwt;
    if (!token) return next(new Error("Unauthorized - No token provided"));

    // Throws if the token is fake or expired; the catch below refuses the connection.
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.userId);
    if (!user) return next(new Error("Unauthorized - Account no longer exists"));

    socket.user = user;
    next();
  } catch (error) {
    next(new Error("Unauthorized - Invalid token"));
  }
});

const userSocketMap = {};

io.on("connection", (socket) => {

  console.log("A user connected", socket.id);

  // Drone হলে: id ফেরত দাও, telemetry নাও, user-এর বাকি কাজ করো না
  if (socket.drone) {
    const droneId = socket.drone._id.toString();
    console.log(`🛸 Drone connected: ${socket.drone.name} (${droneId})`);

    socket.emit("drone-ready", { droneId, name: socket.drone.name });

    socket.on("drone-telemetry", (data = {}) => {
      console.log(`📡 ${socket.drone.name}:`, data);
      io.to("admins").emit("drone-telemetry", { ...data, droneId, ts: Date.now() });
    });

    socket.on("disconnect", () => console.log(`🛸 Drone disconnected: ${socket.drone.name}`));
    return;
  }

  
  // The user id now comes from the checked login cookie, not from what the browser claims.
  const userId = socket.user._id.toString();
  const role = socket.user.role;
  if (role === "admin") socket.join("admins");
  socket.join(userId);
  userSocketMap[userId] = socket.id;

  // Saves the message in MongoDB, then delivers it to the receiver if they are online.
  socket.on("send-message", async ({ to, text } = {}) => {
    if (typeof to !== "string" || !mongoose.isValidObjectId(to)) return;
    if (typeof text !== "string" || !text.trim()) return;

    try {
      const message = await Message.create({ from: userId, to, text });

      io.to(to).emit("new-message", {
        _id: message._id.toString(),
        from: userId,
        text: message.text,
        createdAt: message.createdAt.getTime()
      });
    } catch (error) {
      console.error("Error saving message in socket.js:", error.message);
    }
  });


  //console.log("User Socket Map value: ", userSocketMap);

  // Broadcast the events to all the connected clients (SENDING to the frontend/src/store/useAuthStore.connetSocket)
  io.emit("getOnlineUsers", Object.keys(userSocketMap));


  socket.on("disconnect", () => {
    console.log("A user disconnected", socket.id);
    delete userSocketMap[userId];
    io.emit("getOnlineUsers", Object.keys(userSocketMap));
  })
})
