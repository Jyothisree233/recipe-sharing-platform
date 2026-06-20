import mongoose from 'mongoose';

let isConnected = false;

export const connectDB = async () => {
  const connUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/recipe-sharing';
  try {
    const conn = await mongoose.connect(connUri, { serverSelectionTimeoutMS: 3000 });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    isConnected = true;
    return true;
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    console.log('WARNING: Backend will run with a mock in-memory fallback. Operations will succeed but will reset on server restart.');
    isConnected = false;
    return false;
  }
};

export const getDbStatus = () => isConnected;
