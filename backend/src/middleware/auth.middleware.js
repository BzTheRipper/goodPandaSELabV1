import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

// Authenticates requests using the HTTP-only cookie or an Authorization bearer token.
export const protectRoute = async (req, res, next) => {
  try {
    const bearerToken = req.headers.authorization?.startsWith("Bearer ")
      ? req.headers.authorization.slice(7)
      : null;
    const token = req.cookies.jwt || bearerToken;

    if (!token) {
      return res.status(401).json({ message: "Authentication required." });
    }

    const { userId } = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(userId);

    if (!user) {
      return res.status(401).json({ message: "User not found." });
    }

    req.user = user;
    return next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token." });
  }
};
