import React from "react";
import { Routes, Route } from "react-router-dom"; // <- no BrowserRouter
import ProtectedRoute from "./Components/ProtectedRoute";

// Auth
import Register from "./Components/Auth/Register";
import LoginModernGlass from "./Components/Auth/Login";

// Public
import HeroSection from "./Heropages/HeroSection";
import About from "./Heropages/About";
import Contact from "./Heropages/Contact";
import Navbar from "./Heropages/Navbar";

// Admin
import Layout from "./Adminpages/Layout";
import Admin from "./Adminpages/Admin";
import Addclass from "./Adminpages/Addclass";
import AddScheduleClass from "./Adminpages/AddScheduleClass";
import Addstudent from "./Adminpages/Addstudent";
import Addsubjects from "./Adminpages/Addsubjects";
import Addteacher from "./Adminpages/Addteacher";
import Attendence from "./Adminpages/Attendence";
import Classes from "./Adminpages/Classes";
import Dashboard from "./Adminpages/Dashboard";
import EditClass from "./Adminpages/EditClass";
import EditStudent from "./Adminpages/EditStudent";
import EditSubject from "./Adminpages/EditSubject";
import EditTeacher from "./Adminpages/EditTeacher";
import ScheduleClasses from "./Adminpages/ScheduleClass";
import Setting from "./Adminpages/Setting";
import Students from "./Adminpages/Students";
import Subjects from "./Adminpages/Subjects";
import Teachers from "./Adminpages/Teachers";

// Teacher
import TeacherLayout from "./teacher/TeacherLayout";
import TeacherDashboard from "./teacher/TeacherDashboard";
import TeacherClasses from "./teacher/TeacherClasses";
import TeacherStudents from "./teacher/TeacherStudents";
import TakeAttendance from "./teacher/TakeAttendance";
import TeacherReports from "./teacher/TeacherReports";

// Student
import StudentLayout from "./Student/StudentLayout";
import StudentDashboard from "./Student/StudentDashboard";
import StudentClasses from "./Student/Classes";
import StudentAttendance from "./Student/Attendance";
import StudentNotifications from "./Student/Notifications";

// Shared
import Profile from "./Components/Profile";

function Unauthorized() {
  return (
    <div className="p-8 text-center">
      <h1 className="text-2xl font-bold">Unauthorized</h1>
      <p className="text-gray-600 mt-2">You don’t have access to this page.</p>
    </div>
  );
}

export default function App() {
  return (
    <div className="font-sans">
      <Routes>
        {/* Public */}
        <Route path="/" element={<><Navbar /><HeroSection /></>} />
        <Route path="/home" element={<><Navbar /><HeroSection /></>} />
        <Route path="/about" element={<><Navbar /><About /></>} />
        <Route path="/contact" element={<><Navbar /><Contact /></>} />

        {/* Auth */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<LoginModernGlass />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* Admin Protected */}
        <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
          <Route path="/admin" element={<Layout />}>
            <Route index element={<Admin />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="students" element={<Students />} />
            <Route path="add-student" element={<Addstudent />} />
            <Route path="teachers" element={<Teachers />} />
            <Route path="add-teacher" element={<Addteacher />} />
            <Route path="subjects" element={<Subjects />} />
            <Route path="add-subject" element={<Addsubjects />} />
            <Route path="classes" element={<Classes />} />
            <Route path="add-class" element={<Addclass />} />
            <Route path="edit-class/:id" element={<EditClass />} />
            <Route path="edit-teacher/:id" element={<EditTeacher />} />
            <Route path="edit-student/:id" element={<EditStudent />} />
            <Route path="edit-subject/:id" element={<EditSubject />} />
            <Route path="setting" element={<Setting />} />
            <Route path="schedule-classes" element={<ScheduleClasses />} />
            <Route path="add-schedule-class" element={<AddScheduleClass />} />
            <Route path="attendance" element={<Attendence />} />
          </Route>
        </Route>

        {/* Teacher Protected */}
        <Route element={<ProtectedRoute allowedRoles={["teacher"]} />}>
          <Route path="/teacher" element={<TeacherLayout />}>
            <Route index element={<TeacherDashboard />} />
            <Route path="dashboard" element={<TeacherDashboard />} />
            <Route path="classes" element={<TeacherClasses />} />
            <Route path="classes/:id/students" element={<TeacherStudents />} />
            <Route path="students" element={<TeacherStudents />} />
            <Route path="reports" element={<TeacherReports />} />
            <Route path="attendance" element={<TakeAttendance />} />
            <Route path="attendance/:id" element={<TakeAttendance />} />
          </Route>
        </Route>

        {/* Student Protected */}
        <Route element={<ProtectedRoute allowedRoles={["student"]} />}>
          <Route path="/student" element={<StudentLayout />}>
            <Route index element={<StudentDashboard />} />
            <Route path="dashboard" element={<StudentDashboard />} />
            <Route path="classes" element={<StudentClasses />} />
            <Route path="attendance" element={<StudentAttendance />} />
            <Route path="notifications" element={<StudentNotifications />} />
            <Route path="profile" element={<Profile />} />
          </Route>
        </Route>
      </Routes>
    </div>
  );
}