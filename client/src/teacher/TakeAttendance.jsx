import React, { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";
import { useNavigate } from "react-router-dom";

export default function TakeAttendance() {
  const navigate = useNavigate();

  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({}); // { studentId: 'present' | 'absent' }
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Load all students
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const { data } = await axiosClient.get("/teacher/students");
        const studentsData = data.students || data;
        setStudents(studentsData);

        // Initialize attendance state: default 'present'
        const initialAttendance = {};
        studentsData.forEach((student) => {
          initialAttendance[student._id] = "present";
        });
        setAttendance(initialAttendance);
      } catch {
        setError("Failed to load students");
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  // Handle toggling attendance for a student
  const toggleAttendance = (studentId) => {
    setAttendance((prev) => ({
      ...prev,
      [studentId]: prev[studentId] === "present" ? "absent" : "present",
    }));
  };

  // Handle submit attendance
  const handleSubmit = async () => {
    setSaving(true);
    setError("");
    try {
      // Create attendance records for each student
      const attendanceRecords = Object.entries(attendance).map(([studentId, status]) => ({
        studentId,
        status
      }));

      await axiosClient.post("/teacher/attendance", {
        date,
        attendanceRecords
      });
      alert("Attendance saved successfully.");
      navigate("/teacher/dashboard");
    } catch (err) {
      setError("Failed to save attendance");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-4">Loading students...</div>;
  if (error) return <div className="p-4 text-red-600">{error}</div>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Take Attendance</h1>
      
      <label className="block mb-4">
        Select Date:{" "}
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border border-gray-300 rounded px-2 py-1"
        />
      </label>

      {students.length > 0 ? (
        <>
          <div className="mb-4">
            <p className="text-gray-600">Total Students: {students.length}</p>
          </div>
          
          <ul className="divide-y divide-gray-300 mb-6">
            {students.map(({ _id, name, email }) => (
              <li
                key={_id}
                className="flex justify-between items-center py-3 cursor-pointer hover:bg-gray-100"
                onClick={() => toggleAttendance(_id)}
              >
                <div>
                  <span className="font-medium">{name}</span>
                  <p className="text-sm text-gray-600">{email}</p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-white ${
                    attendance[_id] === "present" ? "bg-green-500" : "bg-red-500"
                  }`}
                >
                  {attendance[_id]}
                </span>
              </li>
            ))}
          </ul>

          <button
            onClick={handleSubmit}
            disabled={saving}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:bg-blue-300"
          >
            {saving ? "Saving..." : "Submit Attendance"}
          </button>
        </>
      ) : (
        <p className="text-gray-600">No students found.</p>
      )}

      {error && <p className="text-red-600 mt-2">{error}</p>}
    </div>
  );
}
