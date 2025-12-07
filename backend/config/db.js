import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://Petnco:t3RFmafTddMa7yby@cluster0.xcq6w6w.mongodb.net/food-del?retryWrites=true&w=majority&appName=Cluster0"
    );
    console.log("DB Connected");
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
};
