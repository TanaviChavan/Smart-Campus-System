import mongoose from 'mongoose';
import Teacher from './src/models/TeacherDetails.js';
import { ScheduleClass } from './src/models/ScheduleClass.js';
import User from './src/models/User.js';
import Subject from './src/models/Subjects.js';
import AdminClass from './src/models/AdminClass.js';
import bcrypt from 'bcryptjs';

// Connect to MongoDB
const mongoURI = 'mongodb+srv://TanaviChavan:Tanavi11@cluster0.ctnatyg.mongodb.net/ams';
mongoose.connect(mongoURI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

async function createTestData() {
  try {
    console.log('=== CREATING TEST DATA ===');
    
    // Create admin user first
    let adminUser = await User.findOne({ email: 'admin@example.com' });
    if (!adminUser) {
      adminUser = await User.create({
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'admin123', // Let the middleware hash this
        role: 'admin'
      });
      console.log('Created admin user');
    }
    
    // Create teacher user
    let teacherUser = await User.findOne({ email: 'teacher@example.com' });
    if (!teacherUser) {
      teacherUser = await User.create({
        name: 'John Teacher',
        email: 'teacher@example.com',
        password: 'admin123', // Let the middleware hash this
        role: 'teacher'
      });
      console.log('Created teacher user');
    }
    
    // Create teacher profile
    let teacher = await Teacher.findOne({ user: teacherUser._id });
    if (!teacher) {
      teacher = await Teacher.create({
        user: teacherUser._id,
        employeeId: 'T001',
        department: 'Computer Science',
        qualifications: 'PhD in Computer Science',
        experience: '5 years',
        phone: '+1234567890',
        dob: new Date('1985-01-01'),
        gender: 'Male',
        address: '123 Teacher Street'
      });
      console.log('Created teacher profile');
    }
    
    // Create a subject
    let subject = await Subject.findOne({ code: 'CS101' });
    if (!subject) {
      subject = await Subject.create({
        name: 'Introduction to Programming',
        code: 'CS101',
        department: 'Computer Science',
        course: 'B.Tech',
        semester: '1',
        credits: 4
      });
      console.log('Created subject');
    }
    
    // Create an admin class
    let adminClass = await AdminClass.findOne({ name: 'CS-A1' });
    if (!adminClass) {
      adminClass = await AdminClass.create({
        name: 'CS-A1',
        department: 'Computer Science',
        course: 'B.Tech',
        semester: 1
      });
      console.log('Created admin class');
    }
    
    // Create scheduled classes
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const dayAfter = new Date();
    dayAfter.setDate(dayAfter.getDate() + 2);
    
    const existingSchedule = await ScheduleClass.findOne({ teacher: teacher._id });
    if (!existingSchedule) {
      await ScheduleClass.create([
        {
          class: adminClass._id,
          subject: subject._id,
          teacher: teacher._id,
          date: tomorrow,
          time: '09:00 AM'
        },
        {
          class: adminClass._id,
          subject: subject._id,
          teacher: teacher._id,
          date: dayAfter,
          time: '10:00 AM'
        }
      ]);
      console.log('Created scheduled classes');
    }
    
    console.log('=== TEST DATA CREATED ===');
    console.log('Teacher Login: teacher@example.com / admin123');
    console.log('Admin Login: admin@example.com / admin123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

createTestData();
