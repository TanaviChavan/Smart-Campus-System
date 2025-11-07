import mongoose from 'mongoose';

const teacherSchema = new mongoose.Schema({
    user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          required: true,
          unique: true, // ✅ keep this if one student per user
        },
  employeeId: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  department: {
    type: String,
    required: true,
    trim: true
  },
  qualifications: {
    type: String,
    required: true,
    trim: true
  },
  experience: {
    type: String,
    required: true,
    min: 0
  },
  phone: {
    type: String,
    required: true,
    match: [/^\+?[0-9]{7,15}$/, 'Please enter a valid phone number']
  },
  dob: {
    type: Date,
    required: true
  },
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Other'],
    required: true
  },
  address: {
    type: String,
    required: true,
    trim: true
  }
}, {
  timestamps: true
});

const Teacher = mongoose.model('Teacher', teacherSchema);
export default Teacher;

