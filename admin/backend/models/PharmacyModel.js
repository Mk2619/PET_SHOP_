import mongoose from "mongoose";

const pharmacySchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, enum: ["Dog Medication","Cat Medication"], required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String }
}, { timestamps: true });

const PharmacyModel = mongoose.model("PharmacyModel", pharmacySchema);
export default PharmacyModel;
