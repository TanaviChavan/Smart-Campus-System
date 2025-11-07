import express from "express";
import {
  getUsersByRole,
  getUserProfile,
  updateUserProfile,
} from "../controllers/userController.js";
import verifyToken from "../middleware/verifyToken.js";

const router = express.Router();

router.get("/", getUsersByRole);

// 🔐 protected
router.get("/profile", verifyToken, getUserProfile);
router.put("/profile", verifyToken, updateUserProfile);

export default router;
