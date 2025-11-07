import Stud from "../models/StudentsDetailsModel.js";
import User from "../models/User.js";
import bcrypt, { hash } from "bcryptjs";

// ✅ Add Student
export const addStudentController = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      rollNo,
      course,
      semester,
      department,
      batch,
      phone,
      dob,
      gender,
      address,
    } = req.body;

    // Check required fields
    if (
      !name ||
      !email ||
      !password ||
      !rollNo ||
      !course ||
      !semester ||
      !department ||
      !batch ||
      !phone ||
      !dob ||
      !gender ||
      !address
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if user already exists
    let userExist = await User.findOne({ email });
    if (userExist) {
      const existingStudent = await Stud.findOne({ user: userExist._id });
      if (existingStudent) {
        return res
          .status(400)
          .json({ message: "Student already exists for this user" });
      }
    }

    // Check for duplicate roll number
    const rollNoExist = await Stud.findOne({ rollNo });
    if (rollNoExist) {
      return res.status(400).json({ message: "Roll number already exists" });
    }

    // Create new user if not exists
    if (!userExist) {
      userExist = new User({
        name,
        email,
        password, // Let the pre-save hook handle hashing
        role: "student",
      });
      await userExist.save();
    }

    // Create Student
    const newStudent = new Stud({
      user: userExist._id,
      rollNo,
      course,
      semester,
      department,
      batch,
      phone,
      dob,
      gender,
      address,
    });

    await newStudent.save();

    res.status(201).json({
      message: "Student registered successfully",
      student: await newStudent.populate("user", "name email"),
    });
  } catch (error) {
    console.error("Error in addStudentController:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ✅ Get All Students
export const getAllStudents = async (req, res) => {
  try {
    const students = await Stud.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(students);
  } catch (error) {
    console.error("Error fetching students:", error);
    res.status(500).json({ message: "Failed to fetch students", error: error.message });
  }
};

// ✅ Get Student by ID
export const getStudentById = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await Stud.findById(id).populate("user", "name email");

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json(student);
  } catch (error) {
    console.error("Error fetching student:", error);
    res.status(500).json({ message: "Failed to fetch student", error: error.message });
  }
};

// ✅ Update Student
export const updateStudent = async (req, res) => {
  try {
    const updated = await Stud.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate("user", "name email");

    if (!updated) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json(updated);
  } catch (error) {
    console.error("Error updating student:", error);
    res.status(500).json({ message: "Failed to update student", error: error.message });
  }
};

// ✅ Delete Student
export const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id || id.length !== 24) {
      return res.status(400).json({ message: "Invalid student ID" });
    }

    const student = await Stud.findById(id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    // Delete linked user also
    await User.findByIdAndDelete(student.user);

    // Delete student
    await Stud.findByIdAndDelete(id);

    res.status(200).json({ message: "Student and linked user deleted successfully" });
  } catch (error) {
    console.error("Error deleting student:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
