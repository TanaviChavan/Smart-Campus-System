import React, { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";
import { useParams, useNavigate } from "react-router-dom";

export default function TeacherStudents() {
  const { id } = useParams(); // classId
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const { data } = await axiosClient.get(`/teacher/classes/${id}/students`);
        setStudents(data);
      } catch {
        setError("Failed to load students");
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, [id]);

  if (loading) return <div className="p-4">Loading students...</div>;
  if (error) return <div className="p-4 text-red-600">{error}</div>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold">Students in Class</h1>
        <button 
          onClick={() => navigate(`/teacher/attendance/${id}`)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Take Attendance
        </button>
      </div>
      {students.length === 0 ? (
        <p>No students assigned to this class.</p>
      ) : (
        <ul className="divide-y divide-gray-300">
          {students.map(({ _id, name, email, rollNumber }) => (
            <li key={_id} className="py-3">
              <p className="font-semibold">{name}</p>
              <p className="text-gray-600">{email}</p>
              {rollNumber && <p className="text-sm text-gray-500">Roll No: {rollNumber}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
