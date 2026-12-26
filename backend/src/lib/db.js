import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI;

    if (!mongoURI) throw new Error("MONGO_URI is not set");

    const conn = await mongoose.connect(mongoURI);
    console.log("MONGODB CONNECTED:", conn.connection.host);
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    process.exit(1); // 1 status code means fail, 0 means success
  }
};
