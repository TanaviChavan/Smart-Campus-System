import express from "express";
import {
  createClass,
  getAllClasses,
  deleteClass,
  getClassById,
  updateClass,
} from "../controllers/classController.js";
import verifyToken from "../middleware/verifyToken.js";

const router = express.Router();

router.post("/", verifyToken, createClass);
router.get("/", verifyToken, getAllClasses);
router.get("/:id", verifyToken, getClassById);
router.put("/:id", verifyToken, updateClass);
router.delete("/:id", verifyToken, deleteClass);

export default router;
