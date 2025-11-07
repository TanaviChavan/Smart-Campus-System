import mongoose from 'mongoose';
import User from './src/models/User.js';
import bcrypt from 'bcryptjs';

// Connect to MongoDB
const mongoURI = 'mongodb+srv://TanaviChavan:Tanavi11@cluster0.ctnatyg.mongodb.net/ams';
mongoose.connect(mongoURI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

async function checkUsers() {
  try {
    console.log('=== CHECKING USERS ===');
    
    const users = await User.find().select('+password');
    console.log('Users found:', users.length);
    
    for (const user of users) {
      console.log(`\nUser: ${user.name}`);
      console.log(`Email: ${user.email}`);
      console.log(`Role: ${user.role}`);
      console.log(`Password Hash: ${user.password}`);
      
      // Test password
      const testPassword = 'admin123';
      const isMatch = await bcrypt.compare(testPassword, user.password);
      console.log(`Password '${testPassword}' matches: ${isMatch}`);
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

checkUsers();
