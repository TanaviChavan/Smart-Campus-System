import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosClient from "../utils/axiosClient";

export default function Addclass() {
  const [form, setForm] = useState({
    name: "",
    department: "",
    course: "",
    semester: "",
  });
  const nav = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosClient.post("/classes", {
        ...form,
        semester: Number(form.semester),
      });
      nav("/admin/classes");
    } catch (e) {
      console.error(e);
      alert(e?.response?.data?.message || "Create failed");
    }
  };

  return (
    <div className="p-6 max-w-xl">
      <h1 className="text-xl font-semibold mb-4">Add Class</h1>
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
        <button className="px-4 py-2 rounded-lg bg-black text-white">Save</button>
      </form>
    </div>
  );
}
