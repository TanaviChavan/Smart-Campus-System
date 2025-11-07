import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosClient from "../utils/axiosClient";

// Move Field component outside to prevent re-creation on each render
const Field = ({ k, type = "text", form, setForm }) => (
  <div className="space-y-1">
    <label className="text-sm">{k}</label>
    <input
      className="w-full border rounded-lg p-2"
      type={type}
      value={form[k]}
      onChange={(e) => setForm({ ...form, [k]: e.target.value })}
      placeholder={k}
    />
  </div>
);

export default function Addstudent() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    rollNo: "",
    course: "",
    semester: "",
    department: "",
    batch: "",
    phone: "",
    dob: "",
    gender: "Male",
    address: "",
  });
  const nav = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    
    try {
      await axiosClient.post("/students/add-student", form);
      nav("/admin/students");
    } catch (e) {
      console.error(e);
      alert(e?.response?.data?.message || "Create failed");
    }
  };

  return (
    <div className="p-6 max-w-2xl">
      <h1 className="text-xl font-semibold mb-4">Add Student</h1>
      <form onSubmit={onSubmit} className="grid sm:grid-cols-2 gap-3">
        <Field k="name" form={form} setForm={setForm} />
        <Field k="email" type="email" form={form} setForm={setForm} />
        <Field k="password" type="password" form={form} setForm={setForm} />
        <Field k="rollNo" form={form} setForm={setForm} />
        <Field k="course" form={form} setForm={setForm} />
        <Field k="semester" form={form} setForm={setForm} />
        <Field k="department" form={form} setForm={setForm} />
        <Field k="batch" form={form} setForm={setForm} />
        <Field k="phone" form={form} setForm={setForm} />
        <Field k="dob" type="date" form={form} setForm={setForm} />
        <div className="space-y-1">
          <label className="text-sm">gender</label>
          <select
            className="w-full border rounded-lg p-2"
            value={form.gender}
            onChange={(e) => setForm({ ...form, gender: e.target.value })}
          >
            <option>Male</option><option>Female</option><option>Other</option>
          </select>
        </div>
        <div className="sm:col-span-2 space-y-1">
          <label className="text-sm">address</label>
          <textarea
            className="w-full border rounded-lg p-2"
            rows={3}
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
          />
        </div>
        <div className="sm:col-span-2">
          <button className="px-4 py-2 rounded-lg bg-black text-white">Save</button>
        </div>
      </form>
    </div>
  );
}
