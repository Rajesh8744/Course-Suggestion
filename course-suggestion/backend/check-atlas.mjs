import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Course from './models/Course.js';

dotenv.config();

const checkAtlas = async () => {
  try {
    console.log('Connecting to:', process.env.MONGO_URI);
    await mongoose.connect(process.env.MONGO_URI);
    const count = await Course.countDocuments();
    console.log('Total Courses in Database:', count);
    
    const activeCount = await Course.countDocuments({ isActive: true });
    console.log('Active Courses:', activeCount);
    
    if (count > 0) {
      const first = await Course.findOne();
      console.log('Sample Course:', first.title);
    }
    
    process.exit(0);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
};

checkAtlas();
