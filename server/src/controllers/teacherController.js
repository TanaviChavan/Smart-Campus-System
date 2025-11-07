// server/src/controllers/teacherController.js
import Attendance from "../models/Attendance.js";
import ClassSession from "../models/ClassSession.js";
import { ScheduleClass } from "../models/ScheduleClass.js";
import User from "../models/User.js";
import Teacher from "../models/TeacherDetails.js";
import Notification from "../models/SNotification.js";
/* ================================================
   📊 DASHBOARD
================================================ */
export const getTeacherDashboard = async (req, res) => {
  try {
    const userId = req.user.id;
    console.log("Getting dashboard for user:", userId);

    // First find the teacher document using the user ID
    const teacher = await Teacher.findOne({ user: userId });
    console.log("Found teacher:", teacher);

    if (!teacher) {
      return res.status(404).json({ message: "Teacher profile not found" });
    }

    const teacherId = teacher._id;

    const totalClasses = await ScheduleClass.countDocuments({ teacher: teacherId });
    const totalStudents = await User.countDocuments({ role: "student" });

    const today = new Date().toISOString().slice(0, 10);
    const todayAttendance = await Attendance.find({
      date: {
        $gte: new Date(today),
        $lt: new Date(new Date(today).getTime() + 24 * 60 * 60 * 1000),
      },
      classId: { $in: await ScheduleClass.find({ teacher: teacherId }).distinct("_id") },
    });
      const avgAttendance =
      todayAttendance.length > 0
        ? Math.round(
            todayAttendance.reduce(
              (sum, a) => sum + a.attendedLectures / a.totalLectures,
              0
            ) /
              todayAttendance.length *
              100
          )
        : 0;

    // Dummy chart data – replace with real queries later
    const weeklyAttendance = [
      { day: "Mon", percentage: 90 },
      { day: "Tue", percentage: 85 },
      { day: "Wed", percentage: 95 },
      { day: "Thu", percentage: 80 },
      { day: "Fri", percentage: 92 },
    ];
    const monthlyTrend = [
      { month: "Apr", percentage: 85 },
      { month: "May", percentage: 88 },
      { month: "Jun", percentage: 84 },
      { month: "Jul", percentage: 90 },
    ];

    // Upcoming Classes - fetch from ScheduleClass model
    const now = new Date();
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    
    const scheduledClasses = await ScheduleClass.find({ 
      teacher: teacherId,
      date: { $gte: todayStart } // Classes for today and future
    })
    .populate('class', 'name')
    .populate('subject', 'name')
    .sort({ date: 1, time: 1 })
    .limit(5);

    console.log("Found scheduled classes:", scheduledClasses);

    const upcomingClasses = scheduledClasses.map(cls => ({
      _id: cls._id,
      name: cls.class?.name || 'Unknown Class',
      subject: cls.subject?.name || 'Unknown Subject',
      time: cls.time,
      date: cls.date.toLocaleDateString(),
      datetime: cls.date
    }));

    // Notifications for this teacher
    const notifications = await Notification.find({
      $or: [{ role: "teacher" }, { userId: userId }],
    })
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      totalClasses,
      totalStudents,
      todaysAttendance: avgAttendance,
      weeklyAttendance,
      monthlyTrend,
      upcomingClasses,
      notifications,
    });
  } catch (error) {
    console.error("Dashboard error:", error);
    res.status(500).json({ error: "Failed to fetch dashboard data" });
  }
};

/* ================================================
   📚 CLASSES
================================================ */
export const getTeacherClasses = async (req, res) => {
  try {
    const teacherId = req.user.id;

    const classes = await ClassSession.find({ teacher: teacherId }).populate("assignedTo");

    const classesWithCount = classes.map((cls) => ({
      _id: cls._id,
      name: cls.name,
      subject: cls.subject,
      totalStudents: (cls.assignedTo || []).length,
    }));

    res.json(classesWithCount);
  } catch (error) {
    console.error("Get classes error:", error);
    res.status(500).json({ message: "Failed to fetch classes" });
  }
};

/* ================================================
   👩‍🎓 STUDENTS
================================================ */
export const getStudentsOfClass = async (req, res) => {
  try {
    const classId = req.params.id;
    const cls = await ClassSession.findById(classId).populate("assignedTo", "name email");
    if (!cls) return res.status(404).json({ message: "Class not found" });
    
    // Map to ensure consistent structure with _id and name
    const students = cls.assignedTo.map(student => ({
      _id: student._id,
      name: student.name,
      email: student.email
    }));
    
    res.json(students);
  } catch (error) {
    console.error("Error fetching class students:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getAllTeacherStudents = async (req, res) => {
  try {
    // Simply get all users with role "student"
    const students = await User.find({ role: "student" }).select("name email").sort({ name: 1 });

    res.status(200).json({ students });
  } catch (error) {
    console.error("Error getting students:", error);
    res.status(500).json({ message: "Server error" });
  }
};
/* ================================================
   📝 ATTENDANCE
================================================ */
export const takeAttendance = async (req, res) => {
  try {
    const classId = req.params.id; // Get from URL params (optional)
    const { date, attendance, attendanceRecords } = req.body;

    console.log("Attendance request:", { classId, date, attendance, attendanceRecords });

    // Handle both old format (class-specific) and new format (general)
    let recordsToProcess = [];
    
    if (attendanceRecords) {
      // New simplified format
      recordsToProcess = attendanceRecords;
    } else if (attendance) {
      // Old format with class ID
      if (!classId) {
        return res.status(400).json({ message: "Class ID required for this format" });
      }
      recordsToProcess = Object.entries(attendance).map(([studentId, status]) => ({
        studentId,
        status,
        date
      }));
    } else {
      return res.status(400).json({ message: "Missing attendance data" });
    }

    if (!date) {
      return res.status(400).json({ message: "Date is required" });
    }

    console.log("Records to process:", recordsToProcess);

    for (let record of recordsToProcess) {
      const { studentId, status } = record;
      const attendanceDate = record.date || date;
      const attendedLectures = status === "present" ? 1 : 0;

      console.log("Processing record:", { studentId, status, attendanceDate });

      // Check if attendance for this date and student already exists
      const existingRecord = await Attendance.findOne({
        student: studentId,
        date: {
          $gte: new Date(attendanceDate).setHours(0, 0, 0, 0),
          $lt: new Date(attendanceDate).setHours(23, 59, 59, 999)
        }
      });

      if (existingRecord) {
        // Update existing record
        existingRecord.status = status === "present" ? "Present" : "Absent";
        existingRecord.attendedLectures = attendedLectures;
        await existingRecord.save();
        console.log("Updated existing record for student:", studentId);
      } else {
        // Create new record
        const newRecord = await Attendance.create({
          student: studentId,
          classId: classId || null, // Optional for general attendance
          subject: "General", // Default subject for simplified attendance
          totalLectures: 1,
          attendedLectures,
          date: new Date(attendanceDate),
          month: new Date(attendanceDate).toLocaleString("default", {
            month: "long",
            year: "numeric",
          }),
          status: status === "present" ? "Present" : "Absent",
        });
        console.log("Created new record for student:", studentId, newRecord._id);
      }
    }

    res.status(200).json({ message: "Attendance recorded successfully" });
  } catch (error) {
    console.error("Error saving attendance:", error);
    res.status(500).json({ message: "Failed to take attendance", error: error.message });
  }
};

/* ================================================
   📅 REPORTS (Class Attendance)
================================================ */
export const getClassAttendance = async (req, res) => {
  try {
    const classId = req.params.id; // Get from URL params

    // Ensure teacher owns this class
    const classData = await ClassSession.findOne({ _id: classId, teacher: req.user.id });
    if (!classData) {
      return res.status(403).json({ message: "Not authorized to view this class's attendance" });
    }

    const records = await Attendance.find({ classId })
      .populate("student", "name email rollNumber")
      .sort({ date: -1 });

    // Format for cleaner frontend display
    const formattedRecords = records.map((rec) => ({
      _id: rec._id,
      student: rec.student,
      status: rec.status || (rec.attendedLectures > 0 ? "Present" : "Absent"),
      date: rec.date,
    }));

    res.json(formattedRecords);
  } catch (error) {
    console.error("Error fetching attendance records:", error);
    res.status(500).json({ message: "Error fetching attendance records" });
  }
};
