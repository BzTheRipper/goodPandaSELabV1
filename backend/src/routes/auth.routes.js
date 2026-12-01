import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

// Defines signup and login endpoints while keeping credentials out of the frontend.
const router = Router();
const signupRoles = new Set(["customer", "restaurant_owner"]);
const loginRoles = new Set(["customer", "restaurant_owner", "admin"]);

// Creates a short-lived token containing only the authenticated user's identity.
function createToken(user) {
  return jwt.sign(
    { userId: user._id.toString(), role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
}

// Registers customers and restaurant owners; admin accounts are not publicly creatable.
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, role = "customer" } = req.body;
    const normalizedEmail = email?.trim().toLowerCase();

    if (!name?.trim() || !normalizedEmail || !password || !signupRoles.has(role)) {
      return res.status(400).json({ message: "Name, email, password, and a valid signup role are required." });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters." });
    }

    if (await User.exists({ email: normalizedEmail })) {
      return res.status(409).json({ message: "An account with this email already exists." });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({ name: name.trim(), email: normalizedEmail, passwordHash, role });

    return res.status(201).json({
      message: "Account created successfully.",
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
      token: createToken(user),
    });
  } catch (error) {
    return res.status(500).json({ message: "Unable to create account." });
  }
});

// Authenticates all supported roles, including admins created outside public signup.
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const normalizedEmail = email?.trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail }).select("+passwordHash");

    if (!user || !loginRoles.has(user.role) || !(await bcrypt.compare(password || "", user.passwordHash))) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    return res.json({
      message: "Login successful.",
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
      token: createToken(user),
    });
  } catch (error) {
    return res.status(500).json({ message: "Unable to log in." });
  }
});

export default router;
