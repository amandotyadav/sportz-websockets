import mongoose from "mongoose";

const connectDB = async () => {
  try {
    if (!process.env.MONGODB_URI) throw new Error("Please provide MONGODB URI");

    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(
      `Connected to the database successfully: ${conn.connection.host}`,
    );
  } catch (error) {
    console.error("Failed to connect to the database:", error.message);
  }
};

export { connectDB };
