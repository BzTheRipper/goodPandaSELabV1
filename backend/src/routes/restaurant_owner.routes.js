import { Router } from "express";
import { listAdmins } from "../controllers/restaurant_owner.controller.js";
import { protectRoute, requireRole } from "../middleware/auth.middleware.js";

const router = Router();

// এই ফাইলের সব route শুধু restaurant owner-এর জন্য
router.use(protectRoute, requireRole("restaurant_owner"));

router.get("/get_admins", listAdmins);

export default router;