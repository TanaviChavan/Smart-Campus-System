import Subject from "../models/Subjects.js";

// @desc    Create a new subject
// @route   POST /api/subjects
// @access  Protected
export const createSubject = async (req, res) => {
  try {
    const { name, code, department, course, semester, credits } = req.body;

    if (!name || !code || !department || !course || !semester) {
      return res.status(400).json({ message: "All required fields must be filled." });
    }

    const existing = await Subject.findOne({ code });
    if (existing) {
      return res.status(409).json({ message: "Subject with this code already exists." });
    }

    const newSubject = new Subject({ name, code, department, course, semester, credits });
    const savedSubject = await newSubject.save();

    res.status(201).json(savedSubject);
  } catch (error) {
    console.error("Create Subject Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// @desc    Get all subjects
// @route   GET /api/subjects
// @access  Protected
export const getSubjects = async (req, res) => {
  try {
    const subjects = await Subject.find().sort({ createdAt: -1 });
    res.status(200).json({ subjects });
  } catch (error) {
    console.error("Fetch Subjects Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// @desc    Delete a subject by ID
// @route   DELETE /api/subjects/:id
// @access  Protected
export const deleteSubject = async (req, res) => {
  try {
    const subjectId = req.params.id;
    const deleted = await Subject.findByIdAndDelete(subjectId);

    if (!deleted) {
      return res.status(404).json({ message: "Subject not found." });
    }

    res.status(200).json({ message: "Subject deleted successfully." });
  } catch (error) {
    console.error("Delete Subject Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// @desc    Update a subject by ID
// @route   PUT /api/subjects/:id
// @access  Protected
export const updateSubject = async (req, res) => {
  try {
    const subjectId = req.params.id;
    const { name, code, department, course, semester, credits } = req.body;

    if (!name || !code || !department || !course || !semester) {
      return res.status(400).json({ message: "All required fields must be filled." });
    }

    const existingSubject = await Subject.findOne({ code, _id: { $ne: subjectId } });
    if (existingSubject) {
      return res.status(409).json({ message: "Another subject with this code already exists." });
    }

    const updated = await Subject.findByIdAndUpdate(
      subjectId,
      { name, code, department, course, semester, credits },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Subject not found." });
    }

    res.status(200).json(updated);
  } catch (error) {
    console.error("Update Subject Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
