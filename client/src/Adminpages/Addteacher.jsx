import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosClient from "../utils/axiosClient";

// Move Field outside to prevent focus issues
const Field = ({ label, value, onChange, type = "text" }) => (
  <div className="space-y-1">
    <label className="text-sm">{label}</label>
    <input
      className="w-full border rounded-lg p-2"
      type={type}
      name={label}
      value={value}
      onChange={onChange}
      placeholder={label}
      required
    />
  </div>
);

export default function Addteacher() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "Pass@123",
    employeeId: "",
    department: "",
    qualifications: "",
    experience: "",
    phone: "",
    dob: "",
    gender: "Male",
    address: "",
    role: "teacher",
  });

  const nav = useNavigate();

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    console.log("Form data:", form);
    try {
      await axiosClient.post("/teachers/add-teacher", form);
      alert("Teacher added successfully!");
      nav("/admin/teachers");
    } catch (e) {
      console.error(e);
      alert(e?.response?.data?.message || "Create failed");
    }
  };

  return (
    <div className="p-6 max-w-2xl">
      <h1 className="text-xl font-semibold mb-4">Add Teacher</h1>
      <form onSubmit={onSubmit} className="grid sm:grid-cols-2 gap-3">
        <Field label="name" value={form.name} onChange={onChange} />
        <Field label="email" value={form.email} onChange={onChange} type="email" />
        {/* <Field label="password" value={form.password} onChange={onChange} type="password" /> */}
        <Field label="employeeId" value={form.employeeId} onChange={onChange} />
        <Field label="department" value={form.department} onChange={onChange} />
        <Field label="qualifications" value={form.qualifications} onChange={onChange} />
        <Field label="experience" value={form.experience} onChange={onChange} />
        <Field label="phone" value={form.phone} onChange={onChange} />
        <Field label="dob" value={form.dob} onChange={onChange} type="date" />

        <div className="space-y-1">
          <label className="text-sm">Gender</label>
          <select
            className="w-full border rounded-lg p-2"
            name="gender"
            value={form.gender}
            onChange={onChange}
          >
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </div>

        <div className="sm:col-span-2 space-y-1">
          <label className="text-sm">Address</label>
          <textarea
            className="w-full border rounded-lg p-2"
            rows={3}
            name="address"
            value={form.address}
            onChange={onChange}
          />
        </div>

        <div className="sm:col-span-2">
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-black text-white w-full"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
