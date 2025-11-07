import mongoose from 'mongoose';
import User from './src/models/User.js';

// Connect to MongoDB
const mongoURI = 'mongodb+srv://TanaviChavan:Tanavi11@cluster0.ctnatyg.mongodb.net/ams';
mongoose.connect(mongoURI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

async function resetUsers() {
  try {
    console.log('=== RESETTING USERS ===');
    
    // Delete existing users
    await User.deleteMany({});
    console.log('Deleted all existing users');
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

resetUsers();
