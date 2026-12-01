import { Router } from "express";
import { checkAuth, login, logout, signup } from "../controllers/auth.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";

// Defines the public and protected authentication endpoints.
const router = Router();

// Registers customers and restaurant owners; admin accounts are not publicly creatable.
router.post("/signup", signup);

// Authenticates all supported roles, including admins created outside public signup.
router.post("/login", login);

// Clears the browser session without requiring a database lookup.
router.post("/logout", logout);

// Returns the current user for clients that restore a session on startup.
router.get("/check", protectRoute, checkAuth);

export default router;
