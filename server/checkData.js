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

async function checkData() {
  try {
    console.log('=== CHECKING DATABASE ===');
    
    // Check teachers
    const teachers = await Teacher.find().populate('user');
    console.log('Teachers found:', teachers.length);
    teachers.forEach(t => console.log(`- Teacher ID: ${t._id}, User: ${t.user?.name}, Role: ${t.user?.role}`));
    
    // Check scheduled classes
    const scheduledClasses = await ScheduleClass.find().populate('teacher class subject');
    console.log('\nScheduled classes found:', scheduledClasses.length);
    scheduledClasses.forEach(c => console.log(`- Class: ${c.class?.name}, Subject: ${c.subject?.name}, Date: ${c.date}, Teacher: ${c.teacher}`));
    
    // Check users with teacher role
    const teacherUsers = await User.find({ role: 'teacher' });
    console.log('\nUsers with teacher role:', teacherUsers.length);
    teacherUsers.forEach(u => console.log(`- User ID: ${u._id}, Name: ${u.name}, Email: ${u.email}`));

    // Check if we have subjects and classes
    const subjects = await Subject.find();
    const classes = await AdminClass.find();
    console.log(`\nSubjects: ${subjects.length}, AdminClasses: ${classes.length}`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

checkData();
