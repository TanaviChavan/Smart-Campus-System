import React, { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";

export default function TeacherReports() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await axiosClient.get("/teacher/reports");
        setReports(res.data);
      } catch (err) {
        console.error("Error fetching reports:", err);
      }
    };
    fetchReports();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Reports</h1>
      <div className="space-y-4">
        {reports.map((rep) => (
          <div
            key={rep._id}
            className="bg-gray-800 p-6 rounded-lg shadow-md"
          >
            <h2 className="text-xl font-bold">{rep.className}</h2>
            <p>Attendance Rate: {rep.attendanceRate}%</p>
            <p>Total Students: {rep.totalStudents}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
