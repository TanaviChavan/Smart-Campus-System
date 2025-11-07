import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";
import axiosClient from "../utils/axiosClient.js";
import { motion } from "framer-motion"; // ✅ add this if not already
// Removed Layout import

const Attendence = () => {
  const { user, loading } = useAuth();

  const [studentAttendance, setStudentAttendance] = useState([]);
  const [teacherAttendance, setTeacherAttendance] = useState([]);
  const [activeTab, setActiveTab] = useState("students");

  const [searchQuery, setSearchQuery] = useState("");
  const [loadingData, setLoadingData] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    setLoadingData(true);
    setError("");
    try {
      let studentResData = [];
      try {
        const studentRes = await axiosClient.get("/attendance/students");
        studentResData = studentRes.data || [];
      } catch (err) {
        console.warn("Students API returned no data or failed:", err.message);
      }

      const teacherRes = await axiosClient.get("/attendance");

      setStudentAttendance(Array.isArray(studentResData) ? studentResData : []);
      setTeacherAttendance(teacherRes.data || []);
    } catch (err) {
      console.error("Error fetching attendance:", err);
      setError(err.response?.data?.message || err.message || "Failed to load attendance.");
    } finally {
      setLoadingData(false);
    }
  };

  if (!loading && (!user || user.role !== "admin")) {
    return <Navigate to="/" replace />;
  }

  const getFilteredData = (data) =>
    data.filter((rec) =>
      `${rec.studentName || rec.teacherName || rec.name || ""} ${rec.status || ""}`
        .toLowerCase()
        .includes(searchQuery.toLowerCase())
    );

  const renderTable = (data, type) => (
    <div className="overflow-x-auto rounded-lg">
      <table className="min-w-full text-sm border-collapse">
        <thead className={type === "students" ? "bg-blue-50" : "bg-green-50"}>
          <tr>
            <th className="text-left p-3 border-b font-semibold">Name</th>
            <th className="text-left p-3 border-b font-semibold">Date</th>
            <th className="text-left p-3 border-b font-semibold">Status</th>
            <th className="text-left p-3 border-b font-semibold">Remarks</th>
          </tr>
        </thead>
        <tbody>
          {data.length > 0 ? (
            data.map((rec, index) => (
              <tr key={rec._id || index} className="hover:bg-gray-100 border-b transition">
                <td className="p-3 font-medium">{rec.studentName || rec.teacherName || rec.name || "—"}</td>
                <td className="p-3 font-medium">
                  {rec.date ? new Date(rec.date).toLocaleDateString() : "—"}
                </td>
                <td className="p-3 font-medium">{rec.status || "—"}</td>
                <td className="p-3 font-medium">{rec.remarks || "-"}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="p-4 text-center text-gray-500">
                No {type} attendance records found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );

  return (
    <motion.div
      className="bg-white text-black p-8 rounded-2xl shadow-lg mb-8"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <h2 className="text-3xl font-bold">📊 Attendance Records</h2>
      </div>

      {/* Tabs */}
      <div className="flex gap-3 mb-6">
        <button
          onClick={() => setActiveTab("students")}
          className={`px-4 py-2 rounded-lg font-medium transition ${
            activeTab === "students" ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
        >
          Students
        </button>
        <button
          onClick={() => setActiveTab("teachers")}
          className={`px-4 py-2 rounded-lg font-medium transition ${
            activeTab === "teachers" ? "bg-green-600 text-white" : "bg-gray-200"
          }`}
        >
          Teachers
        </button>
      </div>

      {/* Search */}
      <div className="flex flex-wrap gap-4 items-center justify-start mb-6">
        <input
          type="text"
          placeholder="🔍 Search by name or status..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Loader & Error */}
      {loadingData && <p className="text-center">Loading attendance records...</p>}
      {error && <p className="text-center text-red-600">{error}</p>}

      {/* Tables */}
      {!loadingData && !error && (
        <>
          {activeTab === "students" &&
            renderTable(getFilteredData(studentAttendance), "students")}
          {activeTab === "teachers" &&
            renderTable(getFilteredData(teacherAttendance), "teachers")}
        </>
      )}
    </motion.div>
  );
};

export default Attendence;
