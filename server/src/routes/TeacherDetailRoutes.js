import express from 'express'
import { AddTeacher, deleteTeacher, getallTeachers, getTeacherById, updateTeacher } from '../controllers/TeacherDetailsController.js';


const teacherRouter = express.Router();

teacherRouter.post("/add-teacher",AddTeacher);
teacherRouter.get("/", getallTeachers);
teacherRouter.get("/:id", getTeacherById);
teacherRouter.put("/:id", updateTeacher);
teacherRouter.delete("/:id", deleteTeacher);
export default teacherRouter;
