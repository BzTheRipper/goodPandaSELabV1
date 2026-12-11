import User from "../models/user.model.js";

// Restaurant owner: lists all admins so the owner can pick one to message.
export async function listAdmins(req, res) {
  try {
    const admins = await User.find({ role: "admin" })
      .select("-passwordHash")
      .sort({ createdAt: -1 });
    return res.json(admins);
  } catch (error) {
    console.log("Error in listAdmins:", error.message);
    return res.status(500).json({ message: "Something went wrong. Please try again." });
  }
}