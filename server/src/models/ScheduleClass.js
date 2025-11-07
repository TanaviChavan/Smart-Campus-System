import mongoose from 'mongoose';

const scheduleClassSchema = new mongoose.Schema({
  class: { type: mongoose.Schema.Types.ObjectId, ref: 'AdminClass', required: true },
  subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject', required: true },
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'Teacher', required: true },
  date: { type: Date, required: true },
  time: { type: String, required: true },
}, { timestamps: true });

export const ScheduleClass = mongoose.model('ScheduleClass', scheduleClassSchema);
