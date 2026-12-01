import jwt from "jsonwebtoken";

// Creates the signed session token used by both browser and API clients.
export function createToken(user) {
  return jwt.sign(
    { userId: user._id.toString(), role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
}

// Stores the token in an HTTP-only cookie for browser sessions.
export function setAuthCookie(res, token) {
  res.cookie("jwt", token, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    maxAge: 24 * 60 * 60 * 1000,
  });
}

// Removes the browser session cookie during logout.
export function clearAuthCookie(res) {
  res.clearCookie("jwt", {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
  });
}

// Takes the 10 digits typed after +880 and returns the full number, or null if invalid.
export function formatPhone(digits) {
  const trimmed = typeof digits === "string" ? digits.trim() : "";
  return /^1\d{9}$/.test(trimmed) ? `+880${trimmed}` : null;
}

// Keeps response serialization consistent across authentication endpoints.
export function serializeUser(user) {
  return { id: user._id, name: user.name, email: user.email, phone: user.phone, role: user.role };
}
