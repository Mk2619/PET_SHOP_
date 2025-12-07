import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import pharmacyRoutes from "./routes/PharmacyRoute.js";

dotenv.config();
const app = express();
const port = process.env.PORT || 5000;

// CORS
app.use(cors({
  origin: ['http://localhost:5173','http://localhost:5174'],
  credentials: true
}));

// Body parser
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Admin MongoDB connected"))
  .catch(err => console.log("❌ Admin MongoDB connection error:", err));

// Routes
app.use("/api/pharmacy", pharmacyRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Admin backend running at http://localhost:" + port);
});

// Start server
app.listen(port, () => console.log(`Admin backend running at http://localhost:${port}`));
