import Teacher from "../models/TeacherDetails.js";
import User from "../models/User.js";
import bcrypt from "bcryptjs";

export const AddTeacher = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      employeeId,
      department,
      qualifications,
      experience,
      phone,
      dob,
      gender,
      address,
    } = req.body;

    if (
      !name ||
      !email ||
      !password ||
      !employeeId ||
      !department ||
      !qualifications ||
      !experience ||
      !phone ||
      !dob ||
      !address ||
      !gender
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const userExist = await User.findOne({ email });
    if (userExist) {
      // ✅ ALSO check if this user already linked to student
      const existingTeacher = await Teacher.findOne({ user: userExist._id });
      if (existingTeacher) {
        return res
          .status(400)
          .json({ message: "Teacher already exists for this user" });
      }
    }
    const empIdExist = await Teacher.findOne({ employeeId });
    if (empIdExist) {
      return res.status(400).json({ message: "Roll number already exists" });
    }

    let newUser = userExist;
    const hashedPassword = await bcrypt.hash(password, 10);
    if (!userExist) {
      newUser = new User({
        name,
        email,
        password: hashedPassword, // Default password for teacher
        role: "teacher",
      });
      await newUser.save();
    }
    const newTeacher = new Teacher({
      user: newUser._id,
      employeeId,
      department,
      qualifications,
      experience,
      phone,
      dob,
      gender,
      address,
    });

    await newTeacher.save();

    res.status(201).json({
      message: "Teacher registered successfully",
      teacher: newTeacher,
    });
  } catch (error) {
    console.error("Error in addStudentController:", error);
    res.status(500).json({ message: "Server Error", error });
  }
};


export const getallTeachers = async (req, res) => {
  try {
    const teachers = await Teacher.find()
      .populate("user", "name email") // only get name and email
      .sort({ createdAt: -1 });

    res.status(200).json(teachers);
  } catch (err) {
    console.error("Error fetching teacher:", err);
    res.status(500).json({ message: "Failed to fetch teachers", error: err });
  }
};

export const getTeacherById = async (req, res) => {
  try {
    const { id } = req.params;
    const teacher = await Teacher.findById(id).populate("user", "name email");

    if (!teacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    res.status(200).json(teacher);
  } catch (err) {
    console.error("Error fetching teacher:", err);
    res.status(500).json({ message: "Failed to fetch teacher", error: err });
  }
};

// ✅ Update teacher by ID
export const updateTeacher = async (req, res) => {
  try {
    const updated = await Teacher.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    res.status(200).json(updated);
  } catch (err) {
    console.error("Error updating teacher:", err);
    res.status(500).json({ message: "Failed to update teacher", error: err });
  }
};

// ✅ Delete teacher by ID
export const deleteTeacher = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id || id.length !== 24) {
      return res.status(400).json({ message: "Invalid teacher ID" });
    }

    const deleted = await Teacher.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    res.status(200).json({ message: "Teacher deleted successfully" });
  } catch (err) {
    console.error("Error deleting teacher:", err);
    res.status(500).json({ message: "Server error", error: err });
  }
};
