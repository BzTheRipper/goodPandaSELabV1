import jwt from "jsonwebtoken";
import dotenv from 'dotenv';


dotenv.config();
export const generateUserTokens = (user, res) => {
    const token = jwt.sign({ userId: user._id.toString(), role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" })

    const expiredTime = 7 * 24 * 60 * 60 * 1000 // mili seconds

    // This is the cookie that will be sent to the frontend, it will be stored in the browser and will be sent with every request to the backend
    res.cookie("jwt", token, {
        maxAge: expiredTime,
        httpOnly: true, // prevent XSS attacks cross-site scripting attacks
        sameSite: "strict", // CSRF attacks cross-site request 
        secure: process.env.NODE_ENV === "production"
    })

    return token;
}

// Removes the browser session cookie during logout.
export function clearAuthCookie(res) {
    try {
        res.cookie("jwt", "", { maxAge: 0 });
        res.status(200).json({ message: "Logged out successfully" });
    } catch (err) {
        console.log("Error in backend logout auth.controller.js", err.message);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

// Takes the 10 digits typed after +880 and returns the full number, or null if invalid.
export function formatPhone(input) {
  if (typeof input !== "string") return null;

  // space আর dash বাদ দাও: "017 1234-5678" -> "01712345678"
  const cleaned = input.replace(/[\s-]/g, "");

  // ঐচ্ছিক prefix (+880 / 880 / 0), তারপর 1 দিয়ে শুরু ১০ ডিজিট
  const match = cleaned.match(/^(?:\+?880|0)?(1\d{9})$/);

  return match ? `+880${match[1]}` : null;
}

export function serializeUser(user) {
    try {
        return {
            _id: user._id,
            fullname: user.fullname,
            email: user.email,
            phone: user.phone,
            role: user.role,
            profilepic: user.profilepic
        };
    } catch (error) {
        console.error("Error serializing user in backend utils.js:", error);
        return null;
    }
}

