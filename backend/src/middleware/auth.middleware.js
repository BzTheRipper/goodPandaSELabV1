import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

export const protectRoute = async (req, res, next) => {
    try {
        // If the token is not present in the cookies, return a 401 Unauthorized response
        const token = req.cookies.jwt;

        if (!token) {
            return res.status(401).json({ message: "Unauthorized - No token provided" });
        }

        const decode = jwt.verify(token, process.env.JWT_SECRET);

        if (!decode) {
            return res.status(401).json({ message: "Unauthorized - Invalid token" });
        }

        const user = await User.findById(decode.userId).select("-passwordHash");

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        req.user = user;

        next();

    } catch (error) {
        if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
            return res.status(401).json({ message: "Unauthorized - Invalid token" });
        }

        console.error("Error in protectRoute middleware:", error.message);
        return res.status(500).json({ message: "Internal server error" });
    }
};

// Lets the request through only if the logged-in user has one of the given roles.
// Use it after protectRoute, which sets req.user. Example: requireRole("admin")
export const requireRole = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized - Not logged in" });
        }

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ message: "Forbidden - You are not allowed to do this" });
        }

        next();
    };
};
