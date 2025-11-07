import express from "express";
import {
  addStudentController,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent
} from "../controllers/StudentController.js";

const studentRouter = express.Router();

// @route   POST /api/students/add-student
// @desc    Add a new student
studentRouter.post("/add-student", addStudentController);

// @route   GET /api/students/
// @desc    Get all students
studentRouter.get("/", getAllStudents);

// @route   GET /api/students/:id
// @desc    Get student by ID
studentRouter.get("/:id", getStudentById);

// @route   PUT /api/students/:id
// @desc    Update student by ID
studentRouter.put("/:id", updateStudent);

// @route   DELETE /api/students/:id
// @desc    Delete student by ID
studentRouter.delete("/:id", deleteStudent);

export default studentRouter;
