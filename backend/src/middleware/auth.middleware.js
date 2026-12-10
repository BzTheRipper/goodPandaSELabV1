//auth.middleware.js
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

export const protectRoute = async (req, res, next) => {
    try {
        // If the token is not present in the cookies, return a 401 Unauthorized response
        const token = req.cookies.jwt;

        if (!token) {
            return res.status(401).json({ message: "Unauthorized - No token provided" });
        }

        // Throws if the token is fake or expired; the catch below turns that into a 401.
        const decode = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decode.userId).select("-passwordHash");

        // The token is real but the account no longer exists, so treat it as logged out.
        if (!user) {
            return res.status(401).json({ message: "Unauthorized - Account no longer exists" });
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
