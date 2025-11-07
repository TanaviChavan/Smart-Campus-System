import express from "express";
import verifyToken from "../middleware/verifyToken.js";
import Notification from "../models/SNotification.js";

const router = express.Router();

router.get("/", verifyToken, async (req, res) => {
  try {
    const userRole = req.role;
    const userId = req.userId;

    // Either role-based or user-specific notifications
    const notifications = await Notification.find({
      $or: [{ role: userRole }, { userId: userId }],
    }).sort({ _id: -1 });

    res.json({ notifications }); // ✅ wrap it inside an object
    } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch notifications" });
  }
});

// POST /api/notifications
router.post("/", verifyToken, async (req, res) => {
  try {
    const { title, message, role, userId } = req.body;

    const notification = new Notification({
      title,
      message,
      role,
      userId,
      time: new Date().toLocaleString(), // or use moment.js if needed
    });

    await notification.save();
    res.status(201).json({ message: "Notification sent" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to send notification" });
  }
});

export default router;
