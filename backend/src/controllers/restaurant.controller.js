//restaurant.controller.js
import mongoose from "mongoose";
import Restaurant from "../models/restaurant.model.js";
import { formatPhone } from "../lib/utils.js";

const restaurantStatuses = new Set(["pending", "approved", "rejected"]);

// Checks the restaurant details an owner sent and returns clean values.
// When creating, name, address and phone are required. When editing (partial), only sent fields are checked.
// Returns { data } on success or { error } with a message for the user.
function readRestaurantFields(body, partial) {
  const { name, description, address, phone, image, isOpen } = body ?? {};
  const data = {};

  if (!partial || name !== undefined) {
    if (typeof name !== "string" || !name.trim()) return { error: "Restaurant name is required." };
    data.name = name.trim();
  }

  if (!partial || address !== undefined) {
    if (typeof address !== "string" || !address.trim()) return { error: "Address is required." };
    data.address = address.trim();
  }

  if (!partial || phone !== undefined) {
    const fullPhone = formatPhone(phone);
    if (!fullPhone) return { error: "Enter the 10 digits after +880, starting with 1." };
    data.phone = fullPhone;
  }

  if (description !== undefined) {
    if (typeof description !== "string") return { error: "Description must be text." };
    data.description = description.trim();
  }

  if (image !== undefined) {
    if (typeof image !== "string") return { error: "Image must be a link." };
    data.image = image.trim();
  }

  if (isOpen !== undefined) {
    if (typeof isOpen !== "boolean") return { error: "isOpen must be true or false." };
    data.isOpen = isOpen;
  }

  return { data };
}

// Sends 400 for Mongoose validation errors (like text that is too long) and 500 for anything else.
function sendError(res, error, where) {
  if (error.name === "ValidationError") {
    return res.status(400).json({ message: "Some restaurant details are too long or invalid." });
  }
  console.log(`Error in ${where} in backend restaurant.controller.js`, error.message);
  return res.status(500).json({ message: "Something went wrong. Please try again." });
}

// Public: lists approved restaurants for customers.
export async function listRestaurants(req, res) {
  try {
    const restaurants = await Restaurant.find({ status: "approved" }).sort({ createdAt: -1 });
    return res.json(restaurants);
  } catch (error) {
    return sendError(res, error, "listRestaurants");
  }
}

// Public: returns one approved restaurant.
export async function getRestaurant(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).json({ message: "Restaurant not found." });
    }

    const restaurant = await Restaurant.findOne({ _id: id, status: "approved" });
    if (!restaurant) {
      return res.status(404).json({ message: "Restaurant not found." });
    }

    return res.json(restaurant);
  } catch (error) {
    return sendError(res, error, "getRestaurant");
  }
}

// Owner: returns the logged-in owner's restaurant, whatever its status.
export async function getMyRestaurant(req, res) {
  try {
    const restaurant = await Restaurant.findOne({ owner: req.user._id });
    if (!restaurant) {
      return res.status(404).json({ message: "You have not created a restaurant yet." });
    }

    return res.json(restaurant);
  } catch (error) {
    return sendError(res, error, "getMyRestaurant");
  }
}

// Owner: creates the owner's restaurant. It starts as pending until an admin approves it.
export async function createRestaurant(req, res) {
  try {
    const { data, error } = readRestaurantFields(req.body, false);
    if (error) return res.status(400).json({ message: error });

    if (await Restaurant.exists({ owner: req.user._id })) {
      return res.status(409).json({ message: "You already have a restaurant." });
    }

    const restaurant = await Restaurant.create({ ...data, owner: req.user._id });
    return res.status(201).json({
      restaurant,
      message: "Restaurant created. It will be visible to customers after an admin approves it."
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "You already have a restaurant." });
    }
    return sendError(res, error, "createRestaurant");
  }
}

// Owner: edits the owner's restaurant. A rejected restaurant goes back to pending for another review.
export async function updateMyRestaurant(req, res) {
  try {
    const { data, error } = readRestaurantFields(req.body, true);
    if (error) return res.status(400).json({ message: error });

    if (Object.keys(data).length === 0) {
      return res.status(400).json({ message: "Send at least one detail to change." });
    }

    const restaurant = await Restaurant.findOne({ owner: req.user._id });
    if (!restaurant) {
      return res.status(404).json({ message: "You have not created a restaurant yet." });
    }

    Object.assign(restaurant, data);
    if (restaurant.status === "rejected") {
      restaurant.status = "pending";
    }
    await restaurant.save();

    return res.json({ restaurant, message: "Restaurant updated." });
  } catch (error) {
    return sendError(res, error, "updateMyRestaurant");
  }
}

// Admin: lists all restaurants with their owners. Optional ?status=pending|approved|rejected filter.
export async function listAllRestaurants(req, res) {
  try {
    const { status } = req.query;
    const filter = {};

    if (status !== undefined) {
      if (!restaurantStatuses.has(status)) {
        return res.status(400).json({ message: "Status must be pending, approved or rejected." });
      }
      filter.status = status;
    }

    const restaurants = await Restaurant.find(filter)
      .populate("owner", "fullname email phone")
      .sort({ createdAt: -1 });

    return res.json(restaurants);
  } catch (error) {
    return sendError(res, error, "listAllRestaurants");
  }
}

// Admin: approves or rejects a restaurant (or puts it back to pending).
export async function setRestaurantStatus(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body ?? {};

    if (!restaurantStatuses.has(status)) {
      return res.status(400).json({ message: "Status must be pending, approved or rejected." });
    }

    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).json({ message: "Restaurant not found." });
    }

    const restaurant = await Restaurant.findByIdAndUpdate(
      id,
      { status },
      { returnDocument: "after", runValidators: true }
    );
    if (!restaurant) {
      return res.status(404).json({ message: "Restaurant not found." });
    }

    return res.json({ restaurant, message: `Restaurant ${status}.` });
  } catch (error) {
    return sendError(res, error, "setRestaurantStatus");
  }
}
