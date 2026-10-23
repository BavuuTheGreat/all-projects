import mongoose from "mongoose";
import "dotenv/config";

const MONGODB_URI = process.env.MONGODB_URI;

const connectDB = async () => {
  if (!MONGODB_URI) {
    throw new Error("MONGODB_URI is not set. Add it to server/.env");
  }
  await mongoose.connect(MONGODB_URI);
  console.log("Database connected");
};

export default connectDB;
