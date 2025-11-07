// controllers/studentAttendanceController.js

import Attendance from "../models/Attendance.js";

// 🔹 1. Attendance Records by Month
export const getStudentAttendance = async (req, res) => {
  const studentId = req.user.id; // Use req.user.id for consistency
  const { month } = req.query;

  try {
    const records = await Attendance.find({ student: studentId, month })
      .populate("classId", "name subject")
      .sort({ date: -1 });

    // Format the records for better display
    const formattedRecords = records.map(record => ({
      _id: record._id,
      date: record.date,
      subject: record.subject,
      className: record.classId?.name || "Unknown Class",
      totalLectures: record.totalLectures,
      attendedLectures: record.attendedLectures,
      status: record.status
    }));

    res.json(formattedRecords);
  } catch (error) {
    console.error("Error fetching attendance:", error);
    res.status(500).json({ message: "Error fetching attendance" });
  }
};

// 🔹 2. Get Available Months (📅 for dropdown)
export const getAttendanceMonths = async (req, res) => {
  const studentId = req.user.id; // Use req.user.id for consistency

  try {
    const months = await Attendance.find({ student: studentId }).distinct("month");

    const sorted = months.sort((a, b) => {
      const aDate = new Date(a);
      const bDate = new Date(b);
      return bDate - aDate; // Most recent first
    });

    res.json({ availableMonths: sorted });
  } catch (error) {
    console.error("Error fetching months:", error);
    res.status(500).json({ message: "Error fetching months" });
  }
};
