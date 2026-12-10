import { Router } from "express";
import { listRestaurantOwners } from "../controllers/admin.controller.js";
import { protectRoute, requireRole } from "../middleware/auth.middleware.js";

const router = Router();

// এই ফাইলের সব route শুধু admin-এর জন্য
router.get("/get_restaurant_owners", protectRoute, requireRole("admin"), listRestaurantOwners);

export default router;