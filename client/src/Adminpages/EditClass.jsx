import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosClient from "../utils/axiosClient";

export default function EditClass() {
  const { id } = useParams();
  const nav = useNavigate();
  const [form, setForm] = useState({
    name: "",
    department: "",
    course: "",
    semester: "",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axiosClient.get(`/classes/${id}`);
        const c = res.data?.class || res.data;
        setForm({
          name: c.name || "",
          department: c.department || "",
          course: c.course || "",
          semester: c.semester || "",
        });
      } catch (e) {
        console.error(e);
        alert("Failed to load");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosClient.put(`/classes/${id}`, {
        ...form,
        semester: Number(form.semester),
      });
      nav("/admin/classes");
    } catch (e) {
      console.error(e);
      alert("Update failed");
    }
  };

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 max-w-xl">
      <h1 className="text-xl font-semibold mb-4">Edit Class</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        {["name", "department", "course", "semester"].map((k) => (
          <div key={k} className="space-y-1">
            <label className="text-sm capitalize">{k}</label>
            <input
              className="w-full border rounded-lg p-2"
              value={form[k]}
              onChange={(e) => setForm({ ...form, [k]: e.target.value })}
              placeholder={k}
            />
          </div>
        ))}
        <button className="px-4 py-2 rounded-lg bg-black text-white">Update</button>
      </form>
    </div>
  );
}
