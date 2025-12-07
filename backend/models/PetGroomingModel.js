import mongoose from 'mongoose';

const GroomingBookingSchema = new mongoose.Schema({
  name:          { type: String, required: true },
  address:       { type: String, required: true },
  breed:         { type: String, required: true },
  contactNumber: { type: String, required: true },
  // petType:       { type: String, enum: ["Dog", "Cat"], required: true },
  date:          { type: String, required: true },   // Format: YYYY-MM-DD
  time:          { type: String, required: true },   // Format: HH:mm
  category:      { type: String, enum: ["Dog Grooming", "Cat Grooming"], required: true },
  serviceType:   { type: String, required: true },
  addOn:         { type: String, default: "" },
  createdAt:     { type: Date, default: Date.now }
});

const PetGroomingModel = mongoose.model('GroomingBooking', GroomingBookingSchema);
export default PetGroomingModel;
