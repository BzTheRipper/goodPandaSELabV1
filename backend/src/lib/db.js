import mongoose from 'mongoose';

// Connects the API process to MongoDB before routes begin accepting requests.
// Reads the connection string when called, after index.js has loaded .env.
export const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) throw new Error("MONGODB_URI is not configured");
  try {
    const connection = await mongoose.connect(mongoUri, { dbName: "UserDataBase" });
    console.log(`MongoDB Connected: ${connection.connection.host}`);
  } catch (error) {
    console.log("MongoDB Connection Error", error.message);
    throw error;
  }
};
