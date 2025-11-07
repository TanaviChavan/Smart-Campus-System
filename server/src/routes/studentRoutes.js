import express from "express";
import { getAllStudents, deleteStudent } from "../controllers/studentController.js";
import { getStudentDashboard } from "../controllers/studentDashboardController.js";
import { getStudentClasses } from "../controllers/studentClassController.js";
import { getStudentAttendance, getAttendanceMonths } from "../controllers/studentAttendanceController.js";
import verifyToken from "../middleware/verifyToken.js";

const router = express.Router();

// Dashboard
router.get("/dashboard", verifyToken, getStudentDashboard);

// Classes
router.get("/classes", verifyToken, getStudentClasses);

// Attendance data for selected month
router.get("/attendance", verifyToken, getStudentAttendance);

// Available attendance months
router.get("/attendance/months", verifyToken, getAttendanceMonths);

// ✅ Get all students
router.get("/", getAllStudents);

// ✅ Delete student by ID
router.delete("/:id", deleteStudent);

export default router;
