import mongoose from 'mongoose';
import { ScheduleClass } from './src/models/ScheduleClass.js';
import Teacher from './src/models/TeacherDetails.js';
import Subject from './src/models/Subjects.js';
import AdminClass from './src/models/AdminClass.js';

// Connect to MongoDB
const mongoURI = 'mongodb+srv://TanaviChavan:Tanavi11@cluster0.ctnatyg.mongodb.net/ams';
mongoose.connect(mongoURI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

async function testScheduleCreation() {
  try {
    console.log('=== TESTING SCHEDULE CREATION ===');
    
    // Get teacher, subject, and class
    const teacher = await Teacher.findOne().populate('user');
    const subject = await Subject.findOne();
    const adminClass = await AdminClass.findOne();
    
    console.log('Teacher:', teacher?.user?.name);
    console.log('Subject:', subject?.name);
    console.log('AdminClass:', adminClass?.name);
    
    if (!teacher || !subject || !adminClass) {
      console.log('Missing required data');
      process.exit(1);
    }
    
    // Create a new schedule
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 3);
    
    const newSchedule = await ScheduleClass.create({
      class: adminClass._id,
      subject: subject._id,
      teacher: teacher._id,
      date: tomorrow,
      time: '11:00 AM'
    });
    
    console.log('Created schedule:', newSchedule);
    
    // Test fetching schedules with population
    const schedules = await ScheduleClass.find()
      .populate('class', 'name')
      .populate('subject', 'name')
      .populate({
        path: 'teacher',
        populate: {
          path: 'user',
          select: 'name'
        }
      });
    
    console.log('\n=== ALL SCHEDULES ===');
    schedules.forEach(sch => {
      console.log(`Class: ${sch.class?.name}, Subject: ${sch.subject?.name}, Teacher: ${sch.teacher?.user?.name}, Date: ${sch.date}, Time: ${sch.time}`);
    });
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

testScheduleCreation();
