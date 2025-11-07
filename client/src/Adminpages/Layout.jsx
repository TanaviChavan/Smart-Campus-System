// Layout.jsx
import React from "react";
import { useNavigate, Outlet } from "react-router-dom";

export default function Layout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white">
      {/* Sidebar */}
      <div className="w-64 bg-[#1e1e4b] text-white flex flex-col p-4 h-screen">
        <h2 className="text-2xl font-bold mb-6">Admin Dashboard</h2>
        <nav className="flex flex-col gap-4">
          <button onClick={() => navigate("/admin")} className="hover:bg-[#2e2e72] py-2 px-4 rounded">Dashboard</button>
          <button onClick={() => navigate("/admin/students")} className="hover:bg-[#2e2e72] py-2 px-4 rounded">Manage Students</button>
          <button onClick={() => navigate("/admin/teachers")} className="hover:bg-[#2e2e72] py-2 px-4 rounded">Manage Teachers</button>
          <button onClick={() => navigate("/admin/subjects")} className="hover:bg-[#2e2e72] py-2 px-4 rounded">Manage Subjects</button>
          <button onClick={() => navigate("/admin/classes")} className="hover:bg-[#2e2e72] py-2 px-4 rounded">Manage Classes</button>
          <button onClick={() => navigate("/admin/schedule-classes")} className="hover:bg-[#2e2e72] py-2 px-4 rounded">Schedule Class</button>
          <button onClick={() => navigate("/admin/attendance")} className="hover:bg-[#2e2e72] py-2 px-4 rounded">View Attendance</button>
          <button onClick={() => navigate("/admin/setting")} className="hover:bg-[#2e2e72] py-2 px-4 rounded">Admin Profile</button>
          <button onClick={handleLogout} className="hover:bg-[#2e2e72] py-2 px-4 rounded">Logout</button>
        </nav>
      </div>

      {/* Content */}
      <main className="flex-1 overflow-y-auto p-6">
        <Outlet />
      </main>
    </div>
  );
}
