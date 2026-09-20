import mongoose from "mongoose";
import { Logger } from "../utils/logger";

export const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017/express-template";
    await mongoose.connect(mongoUri);
    Logger.info("MongoDB connected successfully");
  } catch (error) {
    Logger.error("MongoDB connection failed", { error });
    process.exit(1);
  }
};
