import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosClient from "../utils/axiosClient";

// Move Field component outside to prevent re-creation on each render
const Field = ({ k, type = "text", disabled = false, form, setForm }) => (
  <div className="space-y-1">
    <label className="text-sm">{k}</label>
    <input
      className="w-full border rounded-lg p-2"
      type={type}
      disabled={disabled}
      value={form[k]}
      onChange={(e) => setForm({ ...form, [k]: e.target.value })}
      placeholder={k}
    />
  </div>
);

export default function EditStudent() {
  const { id } = useParams();
  const nav = useNavigate();
  const [form, setForm] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axiosClient.get(`/students/${id}`);
        const s = res.data;
        setForm({
          name: s.user?.name || "",
          email: s.user?.email || "",
          rollNo: s.rollNo || "",
          course: s.course || "",
          semester: s.semester || "",
          department: s.department || "",
          batch: s.batch || "",
          phone: s.phone || "",
          dob: s.dob ? s.dob.substring(0, 10) : "",
          gender: s.gender || "Male",
          address: s.address || "",
        });
      } catch (e) {
        console.error(e);
        alert("Failed to load");
      }
    };
    load();
  }, [id]);

  if (!form) return <div className="p-6">Loading...</div>;

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      // Backend Student update expects only Stud model fields (not user fields).
      const payload = { ...form };
      delete payload.name;
      delete payload.email;
      await axiosClient.put(`/students/${id}`, payload);
      nav("/admin/students");
    } catch (e) {
      console.error(e);
      alert("Update failed");
    }
  };

  return (
    <div className="p-6 max-w-2xl">
      <h1 className="text-xl font-semibold mb-4">Edit Student</h1>
      <form onSubmit={onSubmit} className="grid sm:grid-cols-2 gap-3">
        <Field k="name" disabled form={form} setForm={setForm} />
        <Field k="email" type="email" disabled form={form} setForm={setForm} />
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
          <button className="px-4 py-2 rounded-lg bg-black text-white">Update</button>
        </div>
      </form>
    </div>
  );
}
