// routes/teacherRoutes.js
import express from "express";
import verifyToken from "../middleware/verifyToken.js";
import { getProfile, updateProfile } from "../controllers/profileController.js";
import {
  getTeacherDashboard,
  getTeacherClasses,
  getStudentsOfClass,
  getAllTeacherStudents,
  takeAttendance,
  getClassAttendance, // ✅ New controller for attendance reports
} from "../controllers/teacherController.js";

const router = express.Router();

/* ===== 📊 Dashboard ===== */
router.get("/dashboard", verifyToken, getTeacherDashboard);

/* ===== 📚 Classes ===== */
router.get("/classes", verifyToken, getTeacherClasses);

/* ===== 👥 Students ===== */
router.get("/classes/:id/students", verifyToken, getStudentsOfClass);
router.get("/students", verifyToken, getAllTeacherStudents);

/* ===== 📝 Attendance ===== */
router.post("/attendance", verifyToken, takeAttendance);
router.post("/classes/:id/attendance", verifyToken, takeAttendance);
router.get("/classes/:id/attendance", verifyToken, getClassAttendance);

/* ===== 👤 Profile ===== */
router.get("/profile", verifyToken, getProfile);
router.put("/profile", verifyToken, updateProfile);

export default router;
