import User from "../models/user.model.js";

// Admin: lists every user whose role is restaurant_owner.
export async function listRestaurantOwners(req, res) {
  try {
    const owners = await User.find({ role: "restaurant_owner" })
      .select("-passwordHash")
      .sort({ createdAt: -1 });
    return res.json(owners);
  } catch (error) {
    console.log("Error in listRestaurantOwners:", error.message);
    return res.status(500).json({ message: "Something went wrong. Please try again." });
  }
}