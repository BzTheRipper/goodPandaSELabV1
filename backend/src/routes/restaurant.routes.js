// restaurant.routes.js
import { Router } from "express";
import {
  createRestaurant,
  getMyRestaurant,
  getRestaurant,
  listAllRestaurants,
  listRestaurants,
  setRestaurantStatus,
  updateMyRestaurant
} from "../controllers/restaurant.controller.js";
import { getRestaurantMenu } from "../controllers/menu.controller.js";
import { protectRoute, requireRole } from "../middleware/auth.middleware.js";

// Restaurant endpoints, mounted under /api/restaurants.
const router = Router();

// Owner: see, create and edit their own restaurant.
// These come before "/:id" so that "mine" is not read as a restaurant id.
router.get("/mine", protectRoute, requireRole("restaurant_owner"), getMyRestaurant);
router.post("/", protectRoute, requireRole("restaurant_owner"), createRestaurant);
router.patch("/mine", protectRoute, requireRole("restaurant_owner"), updateMyRestaurant);

// Admin: see every restaurant and approve or reject them.
router.get("/admin", protectRoute, requireRole("admin"), listAllRestaurants);
router.patch("/:id/status", protectRoute, requireRole("admin"), setRestaurantStatus);

// Public: anyone can browse approved restaurants.
router.get("/", listRestaurants);
router.get("/:id", getRestaurant);
router.get("/:id/menu", getRestaurantMenu);

export default router;
