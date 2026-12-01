import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import { clearAuthCookie, createToken, formatPhone, serializeUser, setAuthCookie } from "../lib/utils.js";

const signupRoles = new Set(["customer", "restaurant_owner"]);
const loginRoles = new Set(["customer", "restaurant_owner", "admin"]);

// Registers customers and restaurant owners; admin accounts are provisioned separately.
export async function signup(req, res) {
  try {
    const { name, email, phone, password, role = "customer" } = req.body;
    const normalizedEmail = email?.trim().toLowerCase();

    if (!name?.trim() || !normalizedEmail || !phone || !password || !signupRoles.has(role)) {
      return res.status(400).json({ message: "Name, email, phone number, password, and a valid signup role are required." });
    }
    const fullPhone = formatPhone(phone);
    if (!fullPhone) {
      return res.status(400).json({ message: "Enter the 10 digits after +880, starting with 1." });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters." });
    }
    if (await User.exists({ email: normalizedEmail })) {
      return res.status(409).json({ message: "An account with this email already exists." });
    }
    if (await User.exists({ phone: fullPhone })) {
      return res.status(409).json({ message: "An account with this phone number already exists." });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({ name: name.trim(), email: normalizedEmail, phone: fullPhone, passwordHash, role });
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
    const { identifier = req.body.email, password } = req.body;
    const typed = typeof identifier === "string" ? identifier.trim() : "";
    // A phone may be typed as 1712345678, 01712345678 or +8801712345678.
    const fullPhone = formatPhone(typed.replace(/^(\+880|0)/, ""));
    const query = fullPhone ? { phone: fullPhone } : { email: typed.toLowerCase() };
    const user = await User.findOne(query).select("+passwordHash");

    if (!user || !loginRoles.has(user.role) || !(await bcrypt.compare(password || "", user.passwordHash))) {
      return res.status(401).json({ message: "Invalid email, phone number, or password." });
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
