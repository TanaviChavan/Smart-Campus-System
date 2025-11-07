import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axiosClient from "../utils/axiosClient";

export default function Subjects() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const res = await axiosClient.get("/subjects");
      const data = res.data;
      // Backend returns { subjects: [...] }
      if (data && Array.isArray(data.subjects)) {
        setRows(data.subjects);
      } else if (Array.isArray(data)) {
        setRows(data);
      } else {
        console.warn("API response is not in expected format:", data);
        setRows([]);
      }
    } catch (e) {
      console.error("Error loading subjects:", e);
      setRows([]); // Ensure rows is always an array even on error
      alert("Failed to load subjects");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const onDelete = async (id) => {
    if (!window.confirm("Delete this subject?")) return;
    try {
      await axiosClient.delete(`/subjects/${id}`);
      load();
    } catch (e) {
      console.error(e);
      alert("Delete failed");
    }
  };

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Subjects</h1>
        <Link to="/admin/add-subject" className="px-3 py-2 bg-black text-white rounded-lg">
          + Add Subject
        </Link>
      </div>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left border-b">
                <th className="p-2">Name</th>
                <th className="p-2">Code</th>
                <th className="p-2">Department</th>
                <th className="p-2">Course</th>
                <th className="p-2">Semester</th>
                <th className="p-2">Credits</th>
                <th className="p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {Array.isArray(rows) && rows.map((r) => (
                <tr key={r._id} className="border-b">
                  <td className="p-2">{r.name}</td>
                  <td className="p-2">{r.code}</td>
                  <td className="p-2">{r.department}</td>
                  <td className="p-2">{r.course}</td>
                  <td className="p-2">{r.semester}</td>
                  <td className="p-2">{r.credits}</td>
                  <td className="p-2 space-x-2">
                    <Link
                      to={`/admin/edit-subject/${r._id}`}
                      className="px-2 py-1 rounded border"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => onDelete(r._id)}
                      className="px-2 py-1 rounded border text-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {(!Array.isArray(rows) || rows.length === 0) && (
                <tr>
                  <td className="p-3 text-gray-500" colSpan={7}>
                    No subjects found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
