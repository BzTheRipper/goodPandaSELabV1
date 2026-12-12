// drone.controller.js
import Drone from "../models/drone.model.js";

// Admin: সব drone। Restaurant owner: শুধু যেগুলোতে তার access আছে।
export async function getDrones(req, res) {
  try {
    const filter = req.user.role === "admin" ? {} : { accessUsers: req.user._id };
    const drones = await Drone.find(filter).sort({ createdAt: -1 });
    return res.json(drones);
  } catch (error) {
    console.log("Error in backend drone.controller.js:", error.message);
    return res.status(500).json({ message: "Could not load drones." });
  }
}