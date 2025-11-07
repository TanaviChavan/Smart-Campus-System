import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  classId: { type: mongoose.Schema.Types.ObjectId, ref: "ClassSession", required: false }, // Made optional
  subject: { type: String, required: true },

  totalLectures: { type: Number, default: 1 },
  attendedLectures: { type: Number, default: 0 },

  status: { type: String, enum: ["Present", "Absent"], required: true },

  date: { type: Date, required: true },
  month: { type: String, required: true }, // e.g. "July 2025"
}, { timestamps: true });

export default mongoose.model("Attendance", attendanceSchema);
