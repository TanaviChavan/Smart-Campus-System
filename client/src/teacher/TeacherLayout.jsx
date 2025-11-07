import React from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function TeacherLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="flex h-screen bg-gray-900 text-white">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 p-5 flex flex-col">
        <h2 className="text-2xl font-bold mb-8">Teacher Panel</h2>
        <nav className="flex flex-col gap-3 flex-1">
          <NavLink
            to="/teacher/dashboard"
            className={({ isActive }) =>
              `p-2 rounded-lg ${isActive ? "bg-gray-700" : "hover:bg-gray-700"}`
            }
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/teacher/classes"
            className={({ isActive }) =>
              `p-2 rounded-lg ${isActive ? "bg-gray-700" : "hover:bg-gray-700"}`
            }
          >
            My Classes
          </NavLink>
          <NavLink
            to="/teacher/attendance"
            className={({ isActive }) =>
              `p-2 rounded-lg ${isActive ? "bg-gray-700" : "hover:bg-gray-700"}`
            }
          >
            Take Attendance
          </NavLink>
          <NavLink
            to="/teacher/students"
            className={({ isActive }) =>
              `p-2 rounded-lg ${isActive ? "bg-gray-700" : "hover:bg-gray-700"}`
            }
          >
            Students
          </NavLink>
          <NavLink
            to="/teacher/reports"
            className={({ isActive }) =>
              `p-2 rounded-lg ${isActive ? "bg-gray-700" : "hover:bg-gray-700"}`
            }
          >
            Reports
          </NavLink>
        </nav>

        <button
          onClick={handleLogout}
          className="mt-auto bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg"
        >
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-6">
        <Outlet />
      </main>
    </div>
  );
}
