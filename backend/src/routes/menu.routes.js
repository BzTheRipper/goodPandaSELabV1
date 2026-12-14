// menu.routes.js
import { Router } from "express";
import { addMenuItem, deleteMenuItem, getMyMenu, updateMenuItem } from "../controllers/menu.controller.js";
import { protectRoute, requireRole } from "../middleware/auth.middleware.js";

// Menu endpoints for restaurant owners, mounted under /api/menu.
// The public menu of a restaurant is in restaurant.routes.js: GET /api/restaurants/:id/menu
const router = Router();

// Every route here needs a logged-in restaurant owner.
router.use(protectRoute, requireRole("restaurant_owner"));

router.get("/mine", getMyMenu);
router.post("/", addMenuItem);
router.patch("/:id", updateMenuItem);
router.delete("/:id", deleteMenuItem);

export default router;
