import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosClient from "../utils/axiosClient";

export default function EditSubject() {
  const { id } = useParams();
  const nav = useNavigate();
  const [form, setForm] = useState({
    name: "",
    code: "",
    department: "",
    course: "",
    semester: "",
    credits: 3,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axiosClient.get("/subjects");
        const s = (res.data || []).find((x) => x._id === id);
        if (!s) return alert("Subject not found");
        setForm({
          name: s.name, code: s.code, department: s.department,
          course: s.course, semester: s.semester, credits: s.credits || 3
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
      await axiosClient.put(`/subjects/${id}`, form);
      nav("/admin/subjects");
    } catch (e) {
      console.error(e);
      alert("Update failed");
    }
  };

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 max-w-xl">
      <h1 className="text-xl font-semibold mb-4">Edit Subject</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        {["name", "code", "department", "course", "semester", "credits"].map((k) => (
          <div key={k} className="space-y-1">
            <label className="text-sm capitalize">{k}</label>
            <input
              className="w-full border rounded-lg p-2"
              value={form[k]}
              onChange={(e) => setForm({ ...form, [k]: e.target.value })}
              placeholder={k}
              type={k === "credits" ? "number" : "text"}
            />
          </div>
        ))}
        <button className="px-4 py-2 rounded-lg bg-black text-white">Update</button>
      </form>
    </div>
  );
}
