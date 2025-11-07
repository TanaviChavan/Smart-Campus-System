import AdminClass from "../models/AdminClass.js";

export const createClass = async (req, res) => {
  try {
    const { name, department, course, semester } = req.body;
    const newClass = new AdminClass({ name, department, course, semester });
    const savedClass = await newClass.save();
    res.status(201).json({ success: true, message: 'Class created successfully', class: savedClass });
  } catch (error) {
    res.status(500).json({ message: 'Error creating class', error: error.message });
  }
};

export const getAllClasses = async (req, res) => {
  try {
    const classes = await AdminClass.find();
    res.status(200).json({ success: true, classes });
  } catch (error) {
    res.status(500).json({ message: 'Error getting classes', error: error.message });
  }
};

export const getClassById = async (req, res) => {
  try {
    const { id } = req.params;
    const singleClass = await AdminClass.findById(id);
    if (!singleClass) return res.status(404).json({ success: false, message: 'Class not found' });
    res.status(200).json({ success: true, class: singleClass });
  } catch (error) {
    res.status(500).json({ message: 'Error getting class', error: error.message });
  }
};

export const updateClass = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, department, course, semester } = req.body;
    const updatedClass = await AdminClass.findByIdAndUpdate(id, { name, department, course, semester }, { new: true });
    if (!updatedClass) return res.status(404).json({ success: false, message: 'Class not found' });
    res.status(200).json({ success: true, message: 'Class updated successfully', class: updatedClass });
  } catch (error) {
    res.status(500).json({ message: 'Error updating class', error: error.message });
  }
};

export const deleteClass = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedClass = await AdminClass.findByIdAndDelete(id);
    if (!deletedClass) return res.status(404).json({ success: false, message: 'Class not found' });
    res.status(200).json({ success: true, message: 'Class deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting class', error: error.message });
  }
};
