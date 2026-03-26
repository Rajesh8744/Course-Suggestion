import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let mongoServer;

const connectDB = async () => {
  try {
    // Attempt standard connection with a short timeout
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000
    });
    console.log(`Successfully connected to ${process.env.MONGO_URI.includes('127.0.0.1') ? 'Local' : 'Remote'} MongoDB: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Primary Database Connection Error: ${error.message}`);
    console.log(`Failed to connect to primary Database. Falling back to in-memory default database...`);
    
    try {
      if (!mongoServer) {
        mongoServer = await MongoMemoryServer.create();
      }
      const mongoUri = mongoServer.getUri();
      
      const conn = await mongoose.connect(mongoUri);
      console.log(`In-Memory MongoDB Connected: ${conn.connection.host} (Default DB)`);
      
      // Auto-seed the memory database so the app works out of the box
      const { seedDatabase } = await import('./seed.js');
      await seedDatabase();
      console.log('In-Memory Database ready for use!');
    } catch (memErr) {
      console.error(`Error starting memory server: ${memErr.message}`);
      process.exit(1);
    }
  }
};

export default connectDB;
