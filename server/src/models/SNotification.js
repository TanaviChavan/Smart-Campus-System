//
import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema({
  title: String,
  message: String,
  time: String,
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  role: String, // "student", "teacher", "admin"
});

export default mongoose.model("Notification", notificationSchema);
