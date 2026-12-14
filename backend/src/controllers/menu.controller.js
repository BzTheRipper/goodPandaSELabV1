// menu.controller.js
import mongoose from "mongoose";
import MenuItem from "../models/menuItem.model.js";
import Restaurant from "../models/restaurant.model.js";

// ---------- Helpers ----------

// Checks the dish details an owner sent and returns clean values.
// When adding, name and price are required. When editing (partial), only sent fields are checked.
// Returns { data } on success or { error } with a message for the user.
function readMenuFields(body, partial) {
  const { name, description, price, image, isAvailable } = body ?? {};
  const data = {};

  if (!partial || name !== undefined) {
    if (typeof name !== "string" || !name.trim()) return { error: "Dish name is required." };
    data.name = name.trim();
  }

  if (!partial || price !== undefined) {
    if (typeof price !== "number" || !Number.isFinite(price) || price < 1) {
      return { error: "Price must be a number of at least 1 taka." };
    }
    data.price = price;
  }

  if (description !== undefined) {
    if (typeof description !== "string") return { error: "Description must be text." };
    data.description = description.trim();
  }

  if (image !== undefined) {
    if (typeof image !== "string") return { error: "Image must be a link." };
    data.image = image.trim();
  }

  if (isAvailable !== undefined) {
    if (typeof isAvailable !== "boolean") return { error: "isAvailable must be true or false." };
    data.isAvailable = isAvailable;
  }

  return { data };
}

// Sends 400 for Mongoose validation errors (like a name that is too long) and 500 for anything else.
function sendError(res, error, where) {
  if (error.name === "ValidationError") {
    return res.status(400).json({ message: "Some dish details are too long or invalid." });
  }
  console.log(`Error in ${where} in backend menu.controller.js`, error.message);
  return res.status(500).json({ message: "Something went wrong. Please try again." });
}

// The logged-in owner's restaurant, found from their login cookie (never from what the browser sends).
const findMyRestaurant = (req) => Restaurant.findOne({ owner: req.user._id });

const noRestaurant = (res) => res.status(404).json({ message: "You have not created a restaurant yet." });

// ---------- Owner ----------

// Owner: all dishes of their own restaurant, newest first.
export async function getMyMenu(req, res) {
  try {
    const restaurant = await findMyRestaurant(req);
    if (!restaurant) return noRestaurant(res);

    const items = await MenuItem.find({ restaurant: restaurant._id }).sort({ createdAt: -1 });
    return res.json(items);
  } catch (error) {
    return sendError(res, error, "getMyMenu");
  }
}

// Owner: adds a dish to their own restaurant.
export async function addMenuItem(req, res) {
  try {
    const { data, error } = readMenuFields(req.body, false);
    if (error) return res.status(400).json({ message: error });

    const restaurant = await findMyRestaurant(req);
    if (!restaurant) return noRestaurant(res);

    const item = await MenuItem.create({ ...data, restaurant: restaurant._id });
    return res.status(201).json(item);
  } catch (error) {
    return sendError(res, error, "addMenuItem");
  }
}

// Owner: changes a dish. Only works for a dish of their own restaurant.
export async function updateMenuItem(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return res.status(404).json({ message: "Dish not found." });

    const { data, error } = readMenuFields(req.body, true);
    if (error) return res.status(400).json({ message: error });
    if (Object.keys(data).length === 0) {
      return res.status(400).json({ message: "Send at least one detail to change." });
    }

    const restaurant = await findMyRestaurant(req);
    if (!restaurant) return noRestaurant(res);

    // Looks for the dish only inside this owner's restaurant, so another owner's dish is "not found".
    const item = await MenuItem.findOne({ _id: id, restaurant: restaurant._id });
    if (!item) return res.status(404).json({ message: "Dish not found." });

    item.set(data);
    await item.save();
    return res.json(item);
  } catch (error) {
    return sendError(res, error, "updateMenuItem");
  }
}

// Owner: deletes a dish. Only works for a dish of their own restaurant.
export async function deleteMenuItem(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return res.status(404).json({ message: "Dish not found." });

    const restaurant = await findMyRestaurant(req);
    if (!restaurant) return noRestaurant(res);

    const item = await MenuItem.findOneAndDelete({ _id: id, restaurant: restaurant._id });
    if (!item) return res.status(404).json({ message: "Dish not found." });

    return res.json({ message: `${item.name} was removed from your menu.` });
  } catch (error) {
    return sendError(res, error, "deleteMenuItem");
  }
}

// ---------- Public ----------

// Anyone: the menu of an approved restaurant (sold-out dishes included, so customers can see them greyed out).
export async function getRestaurantMenu(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return res.status(404).json({ message: "Restaurant not found." });

    const restaurant = await Restaurant.findOne({ _id: id, status: "approved" });
    if (!restaurant) return res.status(404).json({ message: "Restaurant not found." });

    const items = await MenuItem.find({ restaurant: restaurant._id }).sort({ createdAt: -1 });
    return res.json(items);
  } catch (error) {
    return sendError(res, error, "getRestaurantMenu");
  }
}
