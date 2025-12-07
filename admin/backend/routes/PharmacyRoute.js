import express from "express";
import multer from "multer";
import Pharmacy from "../models/PharmacyModel";

const router = express.Router();

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + "-" + file.originalname);
  }
});

const upload = multer({ storage });

// Add a pharmacy product
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { name, category, description, price } = req.body;
    const image = req.file ? req.file.filename : null;

    const newProduct = new Pharmacy({ name, category, description, price, image });
    await newProduct.save();
    res.status(201).json({ message: "Product added successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
});

// Get all products
router.get("/", async (req, res) => {
  try {
    const products = await Pharmacy.find();
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
});

export default router;
