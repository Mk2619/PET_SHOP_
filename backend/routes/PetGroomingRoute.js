import express from 'express';
import PetGroomingModel from '../models/PetGroomingModel.js';
const router = express.Router();

// POST groom booking
router.post('/', async (req, res) => {
  try {
    const booking = new PetGroomingModel(req.body);
    await booking.save();
    res.json({ message: 'Grooming appointment booked successfully!' });
  } catch (err) {
    res.status(400).json({ message: err.message || 'Error booking grooming' });
  }
});

// GET all grooming bookings (admin)
router.get('/', async (req, res) => {
  try {
    const bookings = await PetGroomingModel.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: 'Could not fetch grooming bookings' });
  }
});

export default router;
