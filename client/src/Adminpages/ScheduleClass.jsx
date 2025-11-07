import React, { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";

export default function ScheduleClasses() {
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [form, setForm] = useState({
    classId: "",
    subjectId: "",
    teacherId: "",
    date: "",
    time: "",
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const [classesRes, subjectsRes, teachersRes, schedulesRes] = await Promise.all([
          axiosClient.get("/classes"),
          axiosClient.get("/subjects"),
          axiosClient.get("/teachers"),
          axiosClient.get("/schedule-classes"),
        ]);

        console.log("Classes response:", classesRes.data);
        console.log("Subjects response:", subjectsRes.data);
        console.log("Teachers response:", teachersRes.data);
        console.log("Schedules response:", schedulesRes.data);

        // Adjust based on actual API structure
        const loadedClasses =
          classesRes.data?.classes ||
          classesRes.data?.data ||
          (Array.isArray(classesRes.data) ? classesRes.data : []) ||
          [];
        const loadedSubjects =
          subjectsRes.data?.subjects ||
          subjectsRes.data?.data ||
          (Array.isArray(subjectsRes.data) ? subjectsRes.data : []) ||
          [];
        const loadedTeachers =
          (teachersRes.data?.teachers ||
            teachersRes.data?.data ||
            (Array.isArray(teachersRes.data) ? teachersRes.data : []) ||
            []).map((t) => ({
            _id: t._id,
            name: t.user?.name || t.name || "Unnamed",
          }));
        const loadedSchedules =
          (schedulesRes.data?.scheduleClasses ||
            schedulesRes.data?.data ||
            (Array.isArray(schedulesRes.data) ? schedulesRes.data : []) ||
            []).map((sch) => ({
            ...sch,
            teacherName: sch.teacher?.user?.name || sch.teacher?.name || "N/A"
          }));

        setClasses(loadedClasses);
        setSubjects(loadedSubjects);
        setTeachers(loadedTeachers);
        setSchedules(loadedSchedules);
      } catch (err) {
        console.error("Error loading data:", err);
        alert("Failed to load data from server. Check if backend is running!");
      }
    };

    loadData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosClient.post("/schedule-classes/create", {
        classId: form.classId,
        subject: form.subjectId,
        teacher: form.teacherId,
        date: form.date,
        time: form.time,
      });

      alert("Schedule created successfully!");

      const res = await axiosClient.get("/schedule-classes");
      const loadedSchedules = (res.data?.scheduleClasses || res.data?.data || []).map((sch) => ({
        ...sch,
        teacherName: sch.teacher?.user?.name || sch.teacher?.name || "N/A"
      }));
      setSchedules(loadedSchedules);
      setForm({ classId: "", subjectId: "", teacherId: "", date: "", time: "" });
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.message || "Failed to create schedule");
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Add Schedule</h1>

      <form onSubmit={onSubmit} className="space-y-3 mb-8">
        {/* Class */}
        <div className="space-y-1">
          <label className="text-sm">Class</label>
          <select
            className="w-full border rounded-lg p-2"
            name="classId"
            value={form.classId}
            onChange={handleChange}
            required
          >
            <option value="">Select class</option>
            {classes.length > 0 ? (
              classes.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)
            ) : (
              <option disabled>No classes available</option>
            )}
          </select>
        </div>

        {/* Subject */}
        <div className="space-y-1">
          <label className="text-sm">Subject</label>
          <select
            className="w-full border rounded-lg p-2"
            name="subjectId"
            value={form.subjectId}
            onChange={handleChange}
            required
          >
            <option value="">Select subject</option>
            {subjects.length > 0 ? (
              subjects.map((s) => <option key={s._id} value={s._id}>{s.name}</option>)
            ) : (
              <option disabled>No subjects available</option>
            )}
          </select>
        </div>

        {/* Teacher */}
        <div className="space-y-1">
          <label className="text-sm">Teacher</label>
          <select
            className="w-full border rounded-lg p-2"
            name="teacherId"
            value={form.teacherId}
            onChange={handleChange}
            required
          >
            <option value="">Select teacher</option>
            {teachers.length > 0 ? (
              teachers.map((t) => <option key={t._id} value={t._id}>{t.name}</option>)
            ) : (
              <option disabled>No teachers available</option>
            )}
          </select>
        </div>

        {/* Date */}
        <div className="space-y-1">
          <label className="text-sm">Date</label>
          <input
            type="date"
            className="w-full border rounded-lg p-2"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
          />
        </div>

        {/* Time */}
        <div className="space-y-1">
          <label className="text-sm">Time</label>
          <input
            type="time"
            className="w-full border rounded-lg p-2"
            name="time"
            value={form.time}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="px-4 py-2 rounded-lg bg-black text-white">
          Save
        </button>
      </form>

      {/* Existing Schedules */}
      <h2 className="text-xl font-semibold mb-2">Existing Schedules</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border">Class</th>
              <th className="p-2 border">Subject</th>
              <th className="p-2 border">Teacher</th>
              <th className="p-2 border">Date</th>
              <th className="p-2 border">Time</th>
            </tr>
          </thead>
          <tbody>
            {schedules.length > 0 ? (
              schedules.map((sch) => (
                <tr key={sch._id} className="text-center">
                  <td className="p-2 border">{sch.class?.name || "N/A"}</td>
                  <td className="p-2 border">{sch.subject?.name || "N/A"}</td>
                  <td className="p-2 border">{sch.teacherName || sch.teacher?.user?.name || sch.teacher?.name || "N/A"}</td>
                  <td className="p-2 border">{sch.date ? new Date(sch.date).toLocaleDateString() : "N/A"}</td>
                  <td className="p-2 border">{sch.time || "N/A"}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center p-4">No schedules found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
