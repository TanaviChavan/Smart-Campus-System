import Attendance from "../models/Attendance.js";
import ClassSession from "../models/ClassSession.js";
import User from "../models/User.js";

function parseTimeToToday(timeStr) {
  // "05:30 PM" -> Date for today
  const [hourStr, minStr, period] = timeStr.split(/[: ]/);
  let hour = parseInt(hourStr, 10);
  if (period === "PM" && hour < 12) hour += 12;
  if (period === "AM" && hour === 12) hour = 0;
  const d = new Date();
  d.setHours(hour, parseInt(minStr, 10), 0, 0);
  return d;
}

export const getStudentDashboard = async (req, res) => {
  try {
    const studentId = req.userId;
    if (!studentId) return res.status(401).json({ message: "Unauthorized: No user ID found" });

    // Attendance Summary
    const totalClasses = await Attendance.countDocuments({ student: studentId });
    const attendedClasses = await Attendance.countDocuments({ student: studentId, status: "Present" });

    const percentage = totalClasses > 0 ? Math.round((attendedClasses / totalClasses) * 100) : 0;

    const attendanceSummary = {
      percentage,
      classesAttended: attendedClasses,
      leavesTaken: totalClasses - attendedClasses,
    };

    // Next + Upcoming Classes
    const classes = await ClassSession.find({ assignedTo: studentId }).lean();
    const now = new Date();
    const classesWithStart = classes.map((cls) => ({
      ...cls,
      startTime: cls.time ? parseTimeToToday(cls.time) : null,
    })).filter(c => c.startTime);

    const upcomingSorted = classesWithStart.filter(c => c.startTime > now).sort((a,b) => a.startTime - b.startTime);

    const nextClass = upcomingSorted[0] || null;
    const upcomingClasses = upcomingSorted.slice(0, 5);

    // Top students by attendance (simple)
    const topAttendance = await User.find({ role: "student" })
      .sort({ attendancePercent: -1 })
      .limit(5)
      .select("name attendancePercent")
      .lean();

    const topFormatted = topAttendance.map(s => ({ name: s.name, percent: s.attendancePercent || 0 }));

    res.status(200).json({
      attendanceSummary,
      nextClass,
      upcomingClasses,
      topAttendance: topFormatted,
    });
  } catch (err) {
    console.error("Error in student dashboard:", err);
    res.status(500).json({ message: "Server error" });
  }
};
