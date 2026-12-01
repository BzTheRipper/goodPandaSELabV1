import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();
// Reads the database connection string from the backend environment.
const mongoUri = process.env.MONGODB_URI;

// Connects the API process to MongoDB before routes begin accepting requests.
export const connectDB = async () => {
  if (!mongoUri) throw new Error("MONGODB_URI is not configured");
  try {
    const connection = await mongoose.connect(mongoUri, { dbName: "UserDataBase" });
    console.log(`MongoDB Connected: ${connection.connection.host}`);
  } catch (error) {
    console.log("MongoDB Connection Error", error.message);
    throw error;
  }
};
