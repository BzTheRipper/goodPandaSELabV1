import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();
const mongoo_uri = process.env.MONGODB_URI;

export const connectDB = async () => {
    if (!mongoo_uri) throw new Error("MONGODB_URI is not configured");
    try{
        const connection = await mongoose.connect(mongoo_uri);
        console.log(`MongoDB Connected: ${connection.connection.host}`)

    }catch(error){
        console.log("MongoDB Connection Error", error.message);
        throw error;
    }

}
