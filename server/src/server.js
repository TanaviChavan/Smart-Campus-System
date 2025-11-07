// src/server.js

import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";
import profileRoutes from "./routes/profileRoutes.js"; // update path if needed
import notificationRoutes from "./routes/notificationRoutes.js";

import teacherRoutes from "./routes/teacherRoutes.js";

import classRoutes from "./routes/classRoutes.js";
import subjectRoutes from "./routes/SubjectRoute.js";
import studentRouter from "./routes/AStudentRoute.js";
import teacherRouter from "./routes/TeacherDetailRoutes.js";
import scheduleClassRouter from "./routes/ScheduleClassRoutes.js";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes); // universal profile for all roles
app.use("/api/student", studentRoutes);
app.use("/api/notifications", notificationRoutes);

app.use("/api/teacher", teacherRoutes);

app.use("/api/students", studentRouter );
app.use("/api/teachers",teacherRouter)
app.use("/api/classes", classRoutes);
app.use("/api/subjects", subjectRoutes);
app.use("/api/schedule-classes", scheduleClassRouter);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));




