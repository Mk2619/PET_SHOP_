import express from 'express';
import DogBoarding from '../models/dogBoarding.js';

const router = express.Router();

// POST dog boarding booking
router.post('/', async (req, res) => {
  try {
    const booking = new DogBoarding(req.body);
    await booking.save();
    res.json({ message: 'Dog boarding appointment booked successfully!', data: booking });
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: err.message || 'Error booking dog boarding' });
  }
});

// GET all dog boarding bookings (admin)
router.get('/', async (req, res) => {
  try {
    const bookings = await DogBoarding.find().sort({ createdAt: -1 });
    res.json({ success: true, data: bookings });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not fetch dog boarding bookings' });
  }
});

export default router;
