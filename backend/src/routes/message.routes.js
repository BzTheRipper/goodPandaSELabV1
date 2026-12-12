import { Router } from "express";
import { getConversation } from "../controllers/message.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";

const router = Router();

// Only logged-in users can read chat history, and only their own.
router.get("/:userId", protectRoute, getConversation);

export default router;
