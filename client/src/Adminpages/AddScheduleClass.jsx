import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosClient from "../utils/axiosClient";

export default function AddSchedule() {
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [form, setForm] = useState({
    classId: "",
    subject: "",
    teacher: "",
    date: "",
    time: "",
  });
  const nav = useNavigate();

  useEffect(() => {
    const load = async () => {
      try {
        const [c, s, t] = await Promise.all([
          axiosClient.get("/classes"),
          axiosClient.get("/subjects"),
          axiosClient.get("/teachers"),
        ]);
        setClasses(c.data?.classes || c.data || []);
        setSubjects(s.data || []);
        setTeachers(t.data || []);
      } catch (e) {
        console.error(e);
      }
    };
    load();
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosClient.post("/schedule-classes/create", {
        classId: form.classId,
        subject: form.subject,
        teacher: form.teacher,
        date: form.date,
        time: form.time,
      });
      nav("/admin/schedule-classes");
    } catch (e) {
      console.error(e);
      alert(e?.response?.data?.message || "Create failed");
    }
  };

  return (
    <div className="p-6 max-w-xl">
      <h1 className="text-xl font-semibold mb-4">Add Schedule</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <div className="space-y-1">
          <label className="text-sm">Class</label>
          <select
            className="w-full border rounded-lg p-2"
            value={form.classId}
            onChange={(e) => setForm({ ...form, classId: e.target.value })}
          >
            <option value="">Select class</option>
            {classes.map((c) => (
              <option key={c._id} value={c._id}>{c.name}</option>
            ))}
          </select>
        </div>
        <div className="space-y-1">
          <label className="text-sm">Subject</label>
          <select
            className="w-full border rounded-lg p-2"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
          >
            <option value="">Select subject</option>
            {subjects.map((s) => (
              <option key={s._id} value={s._id}>{s.name} ({s.code})</option>
            ))}
          </select>
        </div>
        <div className="space-y-1">
          <label className="text-sm">Teacher</label>
          <select
            className="w-full border rounded-lg p-2"
            value={form.teacher}
            onChange={(e) => setForm({ ...form, teacher: e.target.value })}
          >
            <option value="">Select teacher</option>
            {teachers.map((t) => (
              <option key={t._id} value={t._id}>{t.user?.name}</option>
            ))}
          </select>
        </div>
        <div className="space-y-1">
          <label className="text-sm">Date</label>
          <input
            type="date"
            className="w-full border rounded-lg p-2"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
        </div>
        <div className="space-y-1">
          <label className="text-sm">Time</label>
          <input
            className="w-full border rounded-lg p-2"
            placeholder="e.g. 10:00 AM"
            value={form.time}
            onChange={(e) => setForm({ ...form, time: e.target.value })}
          />
        </div>
        <button className="px-4 py-2 rounded-lg bg-black text-white">Save</button>
      </form>
    </div>
  );
}
