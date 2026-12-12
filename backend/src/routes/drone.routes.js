// drone.routes.js

import { Router } from "express";
import { getDrones } from "../controllers/drone.controller.js";
import { protectRoute, requireRole } from "../middleware/auth.middleware.js";

const router = Router();

router.get("/", protectRoute, requireRole("admin", "restaurant_owner"), getDrones);

export default router;