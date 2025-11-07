import React, { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";
import { useNavigate } from "react-router-dom";

export default function TeacherClasses() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const { data } = await axiosClient.get("/teacher/classes");
        setClasses(data);
      } catch {
        setError("Failed to load classes");
      } finally {
        setLoading(false);
      }
    };
    fetchClasses();
  }, []);

  if (loading) return <div className="p-4">Loading classes...</div>;
  if (error) return <div className="p-4 text-red-600">{error}</div>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Your Classes</h1>
      {classes.length === 0 ? (
        <p>No classes assigned yet.</p>
      ) : (
        <ul className="divide-y divide-gray-300">
          {classes.map(({ _id, name, subject, totalStudents }) => (
            <li
              key={_id}
              className="py-3 cursor-pointer hover:bg-gray-100"
              onClick={() => navigate(`/teacher/classes/${_id}/students`)}
            >
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-semibold">{name}</h2>
                  <p className="text-gray-600">{subject}</p>
                </div>
                <div className="text-sm text-gray-700">
                  Students: {totalStudents}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
