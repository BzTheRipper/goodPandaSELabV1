import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { Server } from "socket.io";
import { connectDB } from "./lib/db.js";

dotenv.config();

const app = express();

connectDB();