import ClassSession from "../models/ClassSession.js";

export const getStudentClasses = async (req, res) => {
  try {
    const studentId = req.userId; // ✅ from verifyToken

    const classes = await ClassSession.find({ assignedTo: studentId });

    res.status(200).json({ classes });
  } catch (error) {
    console.error("Error fetching student classes:", error);
    res.status(500).json({ message: "Failed to fetch classes." });
  }
};
