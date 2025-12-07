import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./config/db.js";

import userRouter from "./routes/userRoute.js";
import foodRouter from "./routes/foodRoute.js";
import cartRouter from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoute.js";
import vetConsultRoutes from "./routes/vetConsult.js";
import PetGroomingRoutes from "./routes/PetGroomingRoute.js";
import dogBoardingRoutes from "./routes/dogBoardingRoute.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

// ✅ Allowed frontend URLs
const allowedOrigins = [
  "https://pet-and-co-1.onrender.com",  // user site
  "https://pet-and-co-admin.onrender.com", // admin site
  "https://pet-and-co.onrender.com", // backend itself (optional)
];

// ✅ CORS middleware
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true); // allow Postman/server requests
      if (allowedOrigins.includes(origin)) return callback(null, true);
      return callback(new Error("CORS not allowed for this origin"), false);
    },
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "token"],
    credentials: true,
  })
);

// ✅ Preflight (OPTIONS) handler — must come before routes
app.options("*", (req, res) => {
  res.header("Access-Control-Allow-Origin", req.headers.origin || "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, PATCH, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization, token");
  res.header("Access-Control-Allow-Credentials", "true");
  return res.sendStatus(200);
});

// ✅ Body parser
app.use(express.json());

// ✅ Connect to database
connectDB();

// ✅ API routes
app.use("/api/user", userRouter);
app.use("/api/food", foodRouter);
app.use("/api/cart", cartRouter);
app.use("/api/order", orderRouter);
app.use("/api/vetconsult", vetConsultRoutes);
app.use("/api/grooming", PetGroomingRoutes);
app.use("/api/dogboarding", dogBoardingRoutes);

// ✅ Static folder for images
app.use("/images", express.static("uploads"));

// ✅ Test route
app.get("/", (req, res) => {
  res.send("✅ Pet & Co Backend API is running successfully!");
});

// ✅ Start server
app.listen(port, () => {
  console.log(`🚀 Server running at: https://pet-and-co.onrender.com`);
  console.log("✅ RAZORPAY_KEY_ID:", process.env.RAZORPAY_KEY_ID);
  console.log("✅ RAZORPAY_KEY_SECRET:", process.env.RAZORPAY_KEY_SECRET);
});
