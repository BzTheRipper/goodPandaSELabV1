import jwt from "jsonwebtoken";

// Signs a 7-day login token and stores it in the HTTP-only "jwt" cookie.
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
    res.cookie("jwt", token, {
        httpOnly: true,
        sameSite: "strict",
        secure: process.env.NODE_ENV !== "development",
        maxAge: 7 * 24 * 60 * 60 * 1000,
    });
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

// Builds the safe user object that signup, login and check all return, so the frontend sees one shape.
export function serializeUser(user) {
    return {
        _id: user._id,
        fullname: user.fullname,
        email: user.email,
        phone: user.phone,
        profilepic: user.profilepic,
        usertype: user.role
    };
}

