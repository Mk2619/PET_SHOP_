import express from "express";
import VetConsult from "../models/VetConsult.js";

const router = express.Router();

// POST: Book a consultation
router.post("/", async (req, res) => {
  try {
    const consult = new VetConsult(req.body);
    await consult.save();
    res.status(201).json({ message: "Consultation booked!" });
  } catch (err) {
    console.error("❌ Error booking consultation:", err);
    res.status(500).json({
      message: "Error booking consultation",
      error: err.message,
    });
  }
});

// GET: Fetch all consultations (for admin)
router.get("/", async (req, res) => {
  try {
    const consultations = await VetConsult.find().sort({ date: -1 });
    res.status(200).json(consultations);
  } catch (err) {
    console.error("❌ Error fetching consultations:", err);
    res.status(500).json({
      message: "Error fetching consultations",
      error: err.message,
    });
  }
});

export default router;
