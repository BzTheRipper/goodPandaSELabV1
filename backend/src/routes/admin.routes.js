import { Router } from "express";
import { listRestaurantOwners, addDrone, updateDrone, deleteDrone, getDronePassword } from "../controllers/admin.controller.js";
import { protectRoute, requireRole } from "../middleware/auth.middleware.js";


const router = Router();

// এই ফাইলের সব route শুধু admin-এর জন্য
router.get("/get_restaurant_owners", protectRoute, requireRole("admin"), listRestaurantOwners);
router.post("/add_drone", protectRoute, requireRole("admin"), addDrone);
router.patch("/update_drone/:id", protectRoute, requireRole("admin"), updateDrone);
router.delete("/delete_drone/:id", protectRoute, requireRole("admin"), deleteDrone);
router.post("/drone_password/:id", protectRoute, requireRole("admin"), getDronePassword);

export default router;