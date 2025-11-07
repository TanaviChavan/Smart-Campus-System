import mongoose from "mongoose";

const classSessionSchema = new mongoose.Schema({
  name: String,                 // e.g. "Class 10A - DS"
  subject: String,              // simple string (ya Subject ref future me)
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // teacher = User
  time: String,                 // "05:30 PM" (human-friendly)
  room: String,
  attendance: String,
  status: String,
  assignedTo: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }], // students
});

const ClassSession = mongoose.model("ClassSession", classSessionSchema);
export default ClassSession;
