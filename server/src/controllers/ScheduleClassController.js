import { ScheduleClass } from '../models/ScheduleClass.js';

// ✅ Create a scheduled class
export const createScheduleClass = async (req, res) => {
  try {
    const { classId, subject, teacher, date, time } = req.body;

    // Basic validation
    if (!classId || !subject || !teacher || !date || !time) {
      return res.status(400).json({
        success: false,
        message: 'All fields (classId, subject, teacher, date, time) are required',
      });
    }

    const newScheduleClass = new ScheduleClass({
      class: classId,   // Schema uses "class", request uses "classId"
      subject,
      teacher,
      date,
      time,
    });

    const savedScheduleClass = await newScheduleClass.save();

    res.status(201).json({
      success: true,
      message: 'Class scheduled successfully',
      scheduleClass: savedScheduleClass,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error scheduling class',
      error: error.message,
    });
  }
};

// ✅ Get all scheduled classes
export const getAllScheduleClasses = async (req, res) => {
  try {
    const scheduleClasses = await ScheduleClass.find()
      .populate('class', 'name')     // populate only name field of class
      .populate('subject', 'name')   // populate subject name
      .populate({
        path: 'teacher',
        populate: {
          path: 'user',
          select: 'name'
        }
      });

    res.status(200).json({
      success: true,
      scheduleClasses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error getting scheduled classes',
      error: error.message,
    });
  }
};

// ✅ Get single scheduled class by ID
export const getScheduleClassById = async (req, res) => {
  try {
    const { id } = req.params;

    const singleScheduleClass = await ScheduleClass.findById(id)
      .populate('class', 'name')
      .populate('subject', 'name')
      .populate({
        path: 'teacher',
        populate: {
          path: 'user',
          select: 'name'
        }
      });

    if (!singleScheduleClass) {
      return res.status(404).json({
        success: false,
        message: 'Scheduled class not found',
      });
    }

    res.status(200).json({
      success: true,
      scheduleClass: singleScheduleClass,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error getting scheduled class',
      error: error.message,
    });
  }
};

// ✅ Update scheduled class
export const updateScheduleClass = async (req, res) => {
  try {
    const { id } = req.params;
    const { classId, subject, teacher, date, time } = req.body;

    const updatedScheduleClass = await ScheduleClass.findByIdAndUpdate(
      id,
      { class: classId, subject, teacher, date, time },
      { new: true }
    );

    if (!updatedScheduleClass) {
      return res.status(404).json({
        success: false,
        message: 'Scheduled class not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Scheduled class updated successfully',
      scheduleClass: updatedScheduleClass,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating scheduled class',
      error: error.message,
    });
  }
};

// ✅ Delete scheduled class
export const deleteScheduleClass = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedScheduleClass = await ScheduleClass.findByIdAndDelete(id);

    if (!deletedScheduleClass) {
      return res.status(404).json({
        success: false,
        message: 'Scheduled class not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Scheduled class deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting scheduled class',
      error: error.message,
    });
  }
};
