import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axiosClient from "../utils/axiosClient";

export default function Students() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const res = await axiosClient.get("/students");
      setRows(res.data || []);
    } catch (e) {
      console.error(e);
      alert("Failed to load students");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const onDelete = async (id) => {
    if (!window.confirm("Delete this student?")) return;
    try {
      await axiosClient.delete(`/students/${id}`);
      load();
    } catch (e) {
      console.error(e);
      alert("Delete failed");
    }
  };

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Students</h1>
        <Link to="/admin/add-student" className="px-3 py-2 bg-black text-white rounded-lg">
          + Add Student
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
                <th className="p-2">Email</th>
                <th className="p-2">Roll No</th>
                <th className="p-2">Course</th>
                <th className="p-2">Semester</th>
                <th className="p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r._id} className="border-b">
                  <td className="p-2">{r.user?.name}</td>
                  <td className="p-2">{r.user?.email}</td>
                  <td className="p-2">{r.rollNo}</td>
                  <td className="p-2">{r.course}</td>
                  <td className="p-2">{r.semester}</td>
                  <td className="p-2 space-x-2">
                    <Link
                      to={`/admin/edit-student/${r._id}`}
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
              {rows.length === 0 && (
                <tr>
                  <td className="p-3 text-gray-500" colSpan={6}>
                    No students found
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
