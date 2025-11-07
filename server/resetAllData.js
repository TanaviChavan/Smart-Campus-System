import mongoose from 'mongoose';
import Teacher from './src/models/TeacherDetails.js';
import { ScheduleClass } from './src/models/ScheduleClass.js';
import User from './src/models/User.js';
import Subject from './src/models/Subjects.js';
import AdminClass from './src/models/AdminClass.js';

// Connect to MongoDB
const mongoURI = 'mongodb+srv://TanaviChavan:Tanavi11@cluster0.ctnatyg.mongodb.net/ams';
mongoose.connect(mongoURI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

async function resetAllData() {
  try {
    console.log('=== RESETTING ALL DATA ===');
    
    // Delete everything
    await User.deleteMany({});
    await Teacher.deleteMany({});
    await ScheduleClass.deleteMany({});
    await Subject.deleteMany({});
    await AdminClass.deleteMany({});
    
    console.log('Deleted all data');
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

resetAllData();
