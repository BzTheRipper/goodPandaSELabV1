import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import { clearAuthCookie, createToken, serializeUser, setAuthCookie } from "../lib/utils.js";

const signupRoles = new Set(["customer", "restaurant_owner"]);
const loginRoles = new Set(["customer", "restaurant_owner", "admin"]);

// Registers customers and restaurant owners; admin accounts are provisioned separately.
export async function signup(req, res) {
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
    const token = createToken(user);
    setAuthCookie(res, token);

    return res.status(201).json({ message: "Account created successfully.", user: serializeUser(user), token });
  } catch (error) {
    return res.status(500).json({ message: "Unable to create account." });
  }
}

// Authenticates all supported roles and starts a browser/API session.
export async function login(req, res) {
  try {
    const { email, password } = req.body;
    const normalizedEmail = email?.trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail }).select("+passwordHash");

    if (!user || !loginRoles.has(user.role) || !(await bcrypt.compare(password || "", user.passwordHash))) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const token = createToken(user);
    setAuthCookie(res, token);
    return res.json({ message: "Login successful.", user: serializeUser(user), token });
  } catch (error) {
    return res.status(500).json({ message: "Unable to log in." });
  }
}

// Ends the browser session by clearing its authentication cookie.
export function logout(req, res) {
  clearAuthCookie(res);
  return res.json({ message: "Logged out successfully." });
}

// Returns the authenticated user for clients restoring a session on startup.
export function checkAuth(req, res) {
  return res.json({ user: serializeUser(req.user) });
}
