import { Router } from "express";
import { listRestaurantOwners, addDrone  } from "../controllers/admin.controller.js";
import { protectRoute, requireRole } from "../middleware/auth.middleware.js";


const router = Router();

// এই ফাইলের সব route শুধু admin-এর জন্য
router.get("/get_restaurant_owners", protectRoute, requireRole("admin"), listRestaurantOwners);
router.post("/add_drone", protectRoute, requireRole("admin"), addDrone);

export default router;