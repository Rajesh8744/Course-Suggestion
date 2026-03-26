import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const testConnection = async () => {
  console.log('Testing connection to:', process.env.MONGO_URI);
  try {
    // Standard Mongoose options for Atlas
    const options = {
      serverSelectionTimeoutMS: 10000, // 10 seconds
    };
    
    const conn = await mongoose.connect(process.env.MONGO_URI, options);
    console.log('Successfully connected to MongoDB Atlas host:', conn.connection.host);
    process.exit(0);
  } catch (error) {
    console.error('Failed to connect to MongoDB Atlas:', error);
    process.exit(1);
  }
};

testConnection();
