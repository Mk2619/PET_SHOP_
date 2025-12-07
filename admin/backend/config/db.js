import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log("✅ Admin MongoDB connected");
  } catch (err) {
    console.error("❌ Admin MongoDB connection error:", err.message);
    process.exit(1);
  }
};
