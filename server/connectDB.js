import mongoose from "mongoose";
import "dotenv/config";

const MONGODB_URI = process.env.MONGODB_URI;

// Reuse one connection. On Vercel each warm function instance keeps it
// between requests instead of reconnecting every time.
let connecting = null;

const connectDB = async () => {
  if (!MONGODB_URI) {
    throw new Error("MONGODB_URI is not set. Add it to server/.env");
  }
  if (mongoose.connection.readyState === 1) return;

  if (!connecting) {
    connecting = mongoose
      .connect(MONGODB_URI, { serverSelectionTimeoutMS: 10000 })
      .then(() => console.log("Database connected"))
      .catch((error) => {
        connecting = null;
        throw error;
      });
  }
  await connecting;
};

export default connectDB;
