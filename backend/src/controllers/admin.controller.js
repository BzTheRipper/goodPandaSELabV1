import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import Drone from "../models/drone.model.js";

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

// Admin: adds a new drone.
export async function addDrone(req, res) {
  try {
    const { name, email, password, type, flightTime, payloadCapacity, height, width, length, profilepic } = req.body;

    if (!name || !email || !password || !type || flightTime === "" || payloadCapacity === "") {
      return res.status(400).json({ message: "Please fill in all required fields." });
    }

    if (await Drone.exists({ email: email.trim().toLowerCase() })) {
      return res.status(409).json({ message: "A drone with this email already exists." });
    }

    const drone = await Drone.create({
      name,
      email,
      passwordHash: await bcrypt.hash(password, 12),
      type,
      flightTime: Number(flightTime),
      payloadCapacity: Number(payloadCapacity),
      dimensions: { height: Number(height) || 0, width: Number(width) || 0, length: Number(length) || 0 },
      profilepic,
    });

    return res.status(201).json({ drone, message: `${drone.name} added successfully.` });
  } catch (error) {
    console.log("Error in addDrone:", error.message);
    return res.status(500).json({ message: "Could not add drone." });
  }
}