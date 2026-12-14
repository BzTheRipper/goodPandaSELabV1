import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import Drone from "../models/drone.model.js";
import { encrypt, decrypt } from "../lib/crypto.js";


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
    const { name, email, password, type, flightTime, payloadCapacity, maxAltitude, height, width, length, profilepic } = req.body;

    if (!name || !email || !password || !type || flightTime === "" || payloadCapacity === "" || !maxAltitude || !height || !length) {
      return res.status(400).json({ message: "Please fill in all required fields." });
    }

    if (await Drone.exists({ email: email.trim().toLowerCase() })) {
      return res.status(409).json({ message: "A drone with this email already exists." });
    }

    const drone = await Drone.create({
      name,
      email,
      passwordHash: await bcrypt.hash(password, 12),
      passwordEncrypted: encrypt(password),
      type,
      flightTime: Number(flightTime),
      payloadCapacity: Number(payloadCapacity),
      dimensions: { height: Number(height) || 0, width: Number(width) || 0, length: Number(length) || 0 },
      maxAltitude: Number(maxAltitude) || 0,
      profilepic,
    });

    return res.status(201).json({ drone, message: `${drone.name} added successfully.` });
  } catch (error) {
    console.log("Error in addDrone:", error.message);
    return res.status(500).json({ message: "Could not add drone." });
  }
}

// Admin: updates a drone. Password খালি থাকলে আগেরটাই থাকবে।
export async function updateDrone(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return res.status(404).json({ message: "Drone not found." });

    const drone = await Drone.findById(id);
    if (!drone) return res.status(404).json({ message: "Drone not found." });

    const { name, email, password, type, flightTime, payloadCapacity, maxAltitude, height, width, length, profilepic } = req.body;

    if (email && email.trim().toLowerCase() !== drone.email) {
      if (await Drone.exists({ email: email.trim().toLowerCase() })) {
        return res.status(409).json({ message: "A drone with this email already exists." });
      }
      drone.email = email;
    }

    if (name) drone.name = name;
    if (type) drone.type = type;
    if (flightTime !== "" && flightTime !== undefined) drone.flightTime = Number(flightTime);
    if (payloadCapacity !== "" && payloadCapacity !== undefined) drone.payloadCapacity = Number(payloadCapacity);
    if (maxAltitude !== "" && maxAltitude !== undefined) drone.maxAltitude = Number(maxAltitude);
    drone.dimensions = { height: Number(height) || 0, width: Number(width) || 0, length: Number(length) || 0 };
    if (profilepic !== undefined) drone.profilepic = profilepic;
    if (password) {
      drone.passwordHash = await bcrypt.hash(password, 12);
      drone.passwordEncrypted = encrypt(password);
    }

    await drone.save();

    const clean = drone.toObject();
    delete clean.passwordHash;
    delete clean.passwordEncrypted;
    return res.json({ drone: clean, message: `${drone.name} updated.` });
  } catch (error) {
    console.log("Error in updateDrone:", error.message);
    return res.status(500).json({ message: "Could not update drone." });
  }
}

// Admin: deletes a drone.
export async function deleteDrone(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return res.status(404).json({ message: "Drone not found." });

    const drone = await Drone.findByIdAndDelete(id);
    if (!drone) return res.status(404).json({ message: "Drone not found." });

    return res.json({ message: `${drone.name} deleted.` });
  } catch (error) {
    console.log("Error in deleteDrone:", error.message);
    return res.status(500).json({ message: "Could not delete drone." });
  }
}

// Admin: নিজের password মিললে তবেই drone-এর password দেখাবে।
export async function getDronePassword(req, res) {
  try {
    const { id } = req.params;
    const { adminPassword } = req.body ?? {};

    if (!adminPassword) return res.status(400).json({ message: "Enter your password." });

    const admin = await User.findById(req.user._id).select("+passwordHash");
    if (!admin || !(await bcrypt.compare(adminPassword, admin.passwordHash))) {
      return res.status(403).json({ message: "Wrong password." });
    }

    if (!mongoose.isValidObjectId(id)) return res.status(404).json({ message: "Drone not found." });

    const drone = await Drone.findById(id).select("+passwordEncrypted");
    if (!drone) return res.status(404).json({ message: "Drone not found." });

    if (!drone.passwordEncrypted) {
      return res.status(404).json({ message: "Password not stored for this drone. Set it once from Edit." });
    }

    return res.json({ password: decrypt(drone.passwordEncrypted) });
  } catch (error) {
    console.log("Error in getDronePassword:", error.message);
    return res.status(500).json({ message: "Could not read password." });
  }
}