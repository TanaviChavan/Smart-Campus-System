import React, { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";
import {
  FaChalkboardTeacher, FaUserGraduate, FaChartLine,
  FaCalendarAlt, FaBell, FaBook, FaUsers
} from "react-icons/fa";

export default function TeacherDashboard() {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosClient.get("/teacher/dashboard")
      .then(res => setData(res.data))
      .catch(() => alert("Failed to load data"))
      .finally(() => setLoading(false));
  }, []);

  if (loading)
    return (
      <div className="flex h-screen justify-center items-center bg-gray-50">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );

  const metrics = [
    { title: "Total Classes", value: data.totalClasses || 0, icon: <FaChalkboardTeacher className="text-blue-500" /> },
    { title: "Total Students", value: data.totalStudents || 0, icon: <FaUserGraduate className="text-green-500" /> },
    { title: "Today’s Attendance", value: `${data.todaysAttendance || 0}%`, icon: <FaChartLine className="text-purple-500" /> },
  ];

  const actions = [
    { name: "Take Attendance", icon: <FaBook /> },
    { name: "View Students", icon: <FaUsers /> },
    { name: "Reports", icon: <FaChartLine /> },
    { name: "Schedule", icon: <FaCalendarAlt /> },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 p-6">
      <header className="mb-6 flex justify-between items-center">
        <h1 className="text-3xl font-bold flex items-center gap-3 text-gray-800">
          <FaChalkboardTeacher className="text-blue-600" /> Teacher Dashboard
        </h1>
        <div className="bg-white px-4 py-2 rounded-xl shadow text-gray-600">
          {new Date().toLocaleDateString()}
        </div>
      </header>

      {/* Metrics */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        {metrics.map((m) => (
          <div key={m.title} className="bg-white p-5 rounded-xl shadow hover:scale-105 transition">
            <div className="flex justify-between items-center mb-2">
              {m.icon}
              <span className="text-gray-400 text-sm">+Growth</span>
            </div>
            <h2 className="text-2xl font-bold">{m.value}</h2>
            <p className="text-gray-600">{m.title}</p>
          </div>
        ))}
      </div>

      {/* Upcoming & Notifications */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Upcoming Classes */}
        <Section title="Upcoming Classes" icon={<FaCalendarAlt className="text-green-600" />}>
          {data.upcomingClasses?.length ? (
            data.upcomingClasses.map((c) => (
              <div key={c._id} className="p-3 bg-gray-50 rounded-lg flex justify-between items-center">
                <div>
                  <h3 className="font-semibold text-gray-800">{c.name}</h3>
                  <p className="text-sm text-gray-600">{c.subject}</p>
                </div>
                <span className="text-sm text-blue-600">{c.time}</span>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center py-4">No upcoming classes</p>
          )}
        </Section>

        {/* Notifications */}
        <Section title="Notifications" icon={<FaBell className="text-orange-500" />}>
          {data.notifications?.length ? (
            data.notifications.map((n) => (
              <div key={n._id} className="p-3 bg-orange-50 rounded-lg mb-2">
                <p className="text-gray-800 text-sm">{n.message}</p>
                <span className="text-xs text-gray-500">{new Date(n.createdAt).toLocaleDateString()}</span>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center py-4">No new notifications</p>
          )}
        </Section>
      </div>

      {/* Quick Actions */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white mt-8 rounded-2xl p-6">
        <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {actions.map((a) => (
            <button
              key={a.name}
              className="bg-white/20 hover:bg-white/30 rounded-xl py-3 flex flex-col items-center transition"
            >
              <div className="text-xl mb-1">{a.icon}</div>
              <span className="text-sm">{a.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Section({ title, icon, children }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-gray-100 rounded-lg">{icon}</div>
        <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
      </div>
      <div className="space-y-2">{children}</div>
    </div>
  );
}
