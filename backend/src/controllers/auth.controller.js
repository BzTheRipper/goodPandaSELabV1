import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import { formatPhone, generateUserTokens, clearAuthCookie, serializeUser } from "../lib/utils.js";

const signupRoles = new Set(["customer", "restaurant_owner"]);
const loginRoles = new Set(["customer", "restaurant_owner", "admin"]);

// Registers customers and restaurant owners; admin accounts are provisioned separately.
export async function signup(req, res) {
  try {
    const { name, email, phone, password, role = "customer" } = req.body;

    if (!name?.trim() || !email || !phone || !password || !signupRoles.has(role)) {
      return res.status(400).json({ message: "All credentials are required" });
    }

    const fullPhone = formatPhone(phone);

    if (!fullPhone) {
      return res.status(400).json({ message: "Enter the 10 digits after +880, starting with 1." });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters." });
    }

    if (await User.exists({ email: email })) {
      return res.status(409).json({ message: "An account with this email already exists." });
    }

    if (await User.exists({ phone: fullPhone })) {
      return res.status(409).json({ message: "An account with this phone number already exists." });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({ name: name.trim(), email: email, phone: fullPhone, passwordHash, role });
    const token = generateUserTokens(user, res);

    res.status(201).json({
      _id: user._id,
      fullname: user.fullname,
      email: user.email,
      profilepic: user.profilepic,
      usertype: user.usertype,
      success: true,
      message: `Hello ${user.name}, your account has been created successfully.`
    });

  } catch (error) {
    console.log("Error in signup in backend auth.controller.js", error.message);
    return res.status(500).json({ message: "Unable to create account." });
  }
}

// Authenticates all supported roles and starts a browser/API session.
export async function login(req, res) {
  try {
    const { identity, password } = req.body;

    const userByPhone = null;
    // Check if identity is an email
    const userByEmail = await User.findOne({ email: identity });
    if (!userByEmail)
    {
      // A phone may be typed as 1712345678, 01712345678 or +8801712345678.
      const fullPhone = formatPhone(identity.replace(/^(\+880|0)/, ""));
      // Check if a user exists with the formatted phone number
      userByPhone = await User.findOne({ phone: fullPhone });

      if (!userByPhone) {
        return res.status(400).json({ message: "Invalid credentials" });
      }
    }

    const user = userByEmail || userByPhone;

    // Checking if the password is correct
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) return res.status(400).json({ message: "Invalid credentials" })

    const token = generateUserTokens(user, res);

    res.status(200).json({
      _id: user._id,
      fullname: user.fullname,
      email: user.email,
      profilepic: user.profilepic,
      usertype: user.usertype,
      message: `Owh hellow ${user.name}, Weelcome, Loggedin successfully`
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
  return res.json({ user: serializeUser(req.user) });
}
