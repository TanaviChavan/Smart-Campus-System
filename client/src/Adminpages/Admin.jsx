import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axiosClient from "../utils/axiosClient";
import { Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend);

export default function Admin() {
  const [stats, setStats] = useState({
    classes: 0,
    subjects: 0,
    students: 0,
    teachers: 0,
    loading: true,
  });

  const [logs, setLogs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      try {
        const [c, s, st, t] = await Promise.all([
          axiosClient.get("/classes"),
          axiosClient.get("/subjects"),
          axiosClient.get("/students"),
          axiosClient.get("/teachers"),
        ]);

        setStats({
          classes: c.data?.classes ? c.data.classes.length : c.data.length || 0,
          subjects: s.data?.length || 0,
          students: st.data?.length || 0,
          teachers: t.data?.length || 0,
          loading: false,
        });

        // Create sample recent logs using fetched students and teachers
        const studentLogs = (st.data || []).slice(0, 5).map((stu) => ({
          user: { name: stu.name || stu.email },
          role: "Student",
          status: "Present",
          time: new Date().toISOString(),
        }));

        const teacherLogs = (t.data || []).slice(0, 5).map((tea) => ({
          user: { name: tea.name || tea.email },
          role: "Teacher",
          status: "Absent",
          time: new Date().toISOString(),
        }));

        setLogs([...studentLogs, ...teacherLogs]);
      } catch (e) {
        console.error(e);
        setStats((p) => ({ ...p, loading: false }));
      }
    };
    load();
  }, []);

  if (stats.loading) return <div className="p-6">Loading...</div>;

  const Card = ({ title, count, to }) => (
    <Link
      to={to}
      className="block p-6 rounded-xl shadow border hover:shadow-md transition"
    >
      <div className="text-sm text-gray-500">{title}</div>
      <div className="text-3xl font-semibold">{count}</div>
    </Link>
  );

  return (
    <div className="p-6 space-y-6">
      {/* Top Title */}
      <h1 className="text-2xl font-semibold">Admin Dashboard</h1>

      {/* Existing Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card title="Classes" count={stats.classes} to="/admin/classes" />
        <Card title="Subjects" count={stats.subjects} to="/admin/subjects" />
        <Card title="Students" count={stats.students} to="/admin/students" />
        <Card title="Teachers" count={stats.teachers} to="/admin/teachers" />
      </div>

      {/* Schedule Button */}
      <div className="grid grid-cols-1 gap-4">
        <Link
          to="/admin/schedule-classes"
          className="inline-flex w-fit items-center gap-2 px-4 py-2 rounded-lg bg-black text-white"
        >
          View / Manage Schedules
        </Link>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div className="bg-white text-black rounded-2xl p-6 shadow h-[300px]">
          <h2 className="text-xl font-semibold mb-4">📈 Weekly Attendance</h2>
          <Bar
            data={{
              labels: ["MON", "TUE", "WED", "THU", "FRI", "SAT"],
              datasets: [
                {
                  label: "Attendance %",
                  data: [80, 90, 75, 95, 85, 70],
                  backgroundColor: "#6366F1",
                  borderRadius: 6,
                },
              ],
            }}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: { legend: { display: false } },
              scales: { y: { beginAtZero: true, max: 100 } },
            }}
          />
        </div>

        <div className="bg-white text-black rounded-2xl p-6 shadow h-[300px]">
          <h2 className="text-xl font-semibold mb-4">🎯 Student vs Teacher</h2>
          <Doughnut
            data={{
              labels: ["Students", "Teachers"],
              datasets: [
                {
                  data: [stats.students, stats.teachers],
                  backgroundColor: ["#10B981", "#3B82F6"],
                },
              ],
            }}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: { legend: { position: "bottom" } },
            }}
          />
        </div>
      </div>

      {/* Recent Logs */}
      <div className="bg-white text-black rounded-2xl p-6 shadow mt-6 overflow-x-auto">
        <h2 className="text-xl font-semibold mb-4">📅 Recent Attendance Logs</h2>
        <table className="w-full text-left text-sm border-t border-gray-300">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2">Name</th>
              <th className="p-2">Role</th>
              <th className="p-2">Status</th>
              <th className="p-2">Time</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log, i) => (
              <tr key={i} className="border-t">
                <td className="p-2">{log.user?.name || "N/A"}</td>
                <td className="p-2 capitalize">{log.role}</td>
                <td
                  className={`p-2 font-semibold ${
                    log.status === "Present" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {log.status}
                </td>
                <td className="p-2">
                  {log.time ? new Date(log.time).toLocaleString() : "N/A"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Notifications */}
      <div className="bg-white text-black rounded-2xl p-6 shadow mt-6">
        <h2 className="text-xl font-semibold mb-4">🔔 Admin Notifications</h2>
        <ul className="list-disc pl-5 space-y-2 text-sm">
          <li>New student registration pending approval</li>
          <li>Attendance data synced with server</li>
          <li>Faculty member John updated profile info</li>
        </ul>
      </div>
    </div>
  );
}
