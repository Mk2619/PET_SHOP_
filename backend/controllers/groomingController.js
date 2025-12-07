import PetGroomingModel from "../models/PetGroomingModel.js";

// List all grooming bookings (admin)
export const listGroomingBookings = async (req, res) => {
  try {
    const bookings = await PetGroomingModel.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Could not fetch grooming bookings" });
  }
};

// Create new grooming booking (user)
export const createGroomingBooking = async (req, res) => {
  try {
    const booking = new PetGroomingModel(req.body);
    await booking.save();
    res.json({ message: "Grooming appointment booked successfully!" });
  } catch (err) {
    res.status(400).json({ message: err.message || "Error booking grooming" });
  }
};

// Update booking status (admin)
export const updateGroomingStatus = async (req, res) => {
  const { id, status } = req.body;
  try {
    const booking = await PetGroomingModel.findByIdAndUpdate(id, { status }, { new: true });
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    res.json({ message: "Booking status updated.", booking });
  } catch (err) {
    res.status(500).json({ message: "Error updating status" });
  }
};

// Get current user's grooming bookings
export const userGroomingBookings = async (req, res) => {
  try {
    // Assumes user ID is attached by auth middleware as req.user.id
    const bookings = await PetGroomingModel.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Could not fetch user's bookings" });
  }
};

// Verify grooming booking (admin/confirmation)
export const verifyGroomingBooking = async (req, res) => {
  const { id } = req.body;
  try {
    const booking = await PetGroomingModel.findByIdAndUpdate(id, { verified: true }, { new: true });
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    res.json({ message: "Booking verified.", booking });
  } catch (err) {
    res.status(500).json({ message: "Error verifying booking" });
  }
};
