import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axiosClient from "../utils/axiosClient";

export default function Teachers() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const res = await axiosClient.get("/teachers");
      setRows(res.data || []);
    } catch (e) {
      console.error(e);
      alert("Failed to load teachers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const onDelete = async (id) => {
    if (!window.confirm("Delete this teacher?")) return;
    try {
      await axiosClient.delete(`/teachers/${id}`);
      load();
    } catch (e) {
      console.error(e);
      alert("Delete failed");
    }
  };

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Teachers</h1>
        <Link to="/admin/add-teacher" className="px-3 py-2 bg-black text-white rounded-lg">
          + Add Teacher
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
                <th className="p-2">Employee ID</th>
                <th className="p-2">Department</th>
                <th className="p-2">Qualifications</th>
                <th className="p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r._id} className="border-b">
                  <td className="p-2">{r.user?.name}</td>
                  <td className="p-2">{r.user?.email}</td>
                  <td className="p-2">{r.employeeId}</td>
                  <td className="p-2">{r.department}</td>
                  <td className="p-2">{r.qualifications}</td>
                  <td className="p-2 space-x-2">
                    <Link
                      to={`/admin/edit-teacher/${r._id}`}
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
                    No teachers found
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
