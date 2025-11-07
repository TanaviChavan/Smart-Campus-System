import mongoose from 'mongoose';

const adminClassSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  department: { type: String, required: true },
  course: { type: String, required: true },
  semester: { type: Number, required: true },
}, { timestamps: true });

const AdminClass = mongoose.model('AdminClass', adminClassSchema);
export default AdminClass;
