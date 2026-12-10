import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import { formatPhone, generateUserTokens, clearAuthCookie, serializeUser } from "../lib/utils.js";

const signupRoles = new Set(["customer", "restaurant_owner"]);

// A simple email shape check: something@something.something, with no spaces.
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Registers customers and restaurant owners; admin accounts are provisioned separately.
export async function signup(req, res) {
  try {
    const { fullname, email, phone, password, role } = req.body;

    // Every field must be text with something in it, and the role must be one that can sign up.
    if (
      typeof fullname !== "string" || typeof email !== "string" ||
      typeof phone !== "string" || typeof password !== "string" ||
      !fullname.trim() || !email.trim() || !phone || !password || !signupRoles.has(role)
    ) {
      return res.status(400).json({ message: "All credentials are required" });
    }

    if (fullname.trim().length > 100) {
      return res.status(400).json({ message: "Full name must be 100 characters or less." });
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (!emailPattern.test(normalizedEmail)) {
      return res.status(400).json({ message: "Enter a valid email address." });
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
    const user = await User.create({ fullname: fullname.trim(), email: normalizedEmail, phone: fullPhone, passwordHash: passwordHash, role: role });
    const token = generateUserTokens(user, res);

    res.status(201).json({
      ...serializeUser(user),
      success: true,
      message: `Hello ${user.fullname}, your account has been created successfully.`
    });

  } catch (error) {
    console.log("Error in signup in backend auth.controller.js", error.message);
    if (error.code === 11000) {
      return res.status(409).json({ message: "Email or phone already in use." });
    }
    // The database refused a value (a rule in user.model.js); that is bad input, not a server crash.
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: "Some account details are invalid." });
    }
    return res.status(500).json({ message: "Unable to create account." });
  }
}

// Authenticates all supported roles and starts a browser/API session.
export async function login(req, res) {
  try {
    const { identity, password } = req.body;

    if (typeof identity !== "string" || typeof password !== "string") {
      return res.status(400).json({ message: "Identity and password are required." });
    }

    var userByPhone = null;
    // Check if identity is an email
    const normalizedIdentity = identity.trim().toLowerCase();
    const userByEmail = await User.findOne({ email: normalizedIdentity }).select("+passwordHash");
    if (!userByEmail) {
      const fullPhone = formatPhone(identity);
      userByPhone = fullPhone
        ? await User.findOne({ phone: fullPhone }).select("+passwordHash")
        : null;
      if (!userByPhone) {
        return res.status(400).json({ message: "Invalid credentials" });
      }
    }

    const user = userByEmail || userByPhone;
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    // Checking if the password is correct
    const isPasswordCorrect = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordCorrect) return res.status(400).json({ message: "Invalid credentials" })

    const token = generateUserTokens(user, res);

    res.status(200).json({
      ...serializeUser(user),
      message: `Owh hellow ${user.fullname}, Weelcome, Loggedin successfully`
    });

  } catch (error) {
    console.log("Error in login in backend auth.controller.js", error.message);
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
  return res.json(serializeUser(req.user));
}
