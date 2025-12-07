import dotenv from "dotenv";
dotenv.config(); // must be first

import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import Razorpay from "razorpay";
import crypto from "crypto";

// Initialize Razorpay instance
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

console.log("✅ RAZORPAY_KEY_ID =", process.env.RAZORPAY_KEY_ID);
console.log("✅ RAZORPAY_KEY_SECRET =", process.env.RAZORPAY_KEY_SECRET);

// -------------------- RAZORPAY PAYMENT --------------------
export const placeOrder = async (req, res) => {
  console.log("🔥 placeOrder route called");
  try {
    const { userId, items, amount, address } = req.body;

    // Create order in DB
    const newOrder = await orderModel.create({
      userId,
      items,
      amount,
      address,
      payment: false
    });
    await newOrder.save();

    // Clear user's cart
    await userModel.findByIdAndUpdate(userId, { cartdata: {} });

    // Razorpay order options
    const options = {
      amount: Math.round(amount * 100), // in paise
      currency: "INR",
      receipt: newOrder._id.toString(),
      payment_capture: 1
    };
    console.log("Creating Razorpay order with options:", options);

    // Create Razorpay order
    const order = await razorpay.orders.create(options);
    console.log("Razorpay created order:", order);

    res.json({
      success: true,
      order: { ...order, currency: "INR" },
      orderId: newOrder._id
    });
  } catch (err) {
    console.error("❌ Error in placeOrder:", err);
    res.status(500).json({ success: false, message: "Error placing Razorpay order" });
  }
};

// -------------------- CASH ON DELIVERY --------------------
export const placeOrderCod = async (req, res) => {
  try {
    const { userId, items, amount, address } = req.body;
    await orderModel.create({ userId, items, amount, address, payment: true });
    res.json({ success: true, message: "Order Placed (COD)" });
  } catch (err) {
    console.error("❌ Error in placeOrderCod:", err);
    res.status(500).json({ success: false, message: "Error placing COD order" });
  }
};

// -------------------- VERIFY RAZORPAY PAYMENT --------------------
export const verifyOrder = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest("hex");

    if (expectedSignature === razorpay_signature) {
      await orderModel.findByIdAndUpdate(orderId, { payment: true });
      res.json({ success: true });
    } else {
      await orderModel.findByIdAndDelete(orderId);
      res.status(400).json({ success: false, message: "Payment verification failed" });
    }
  } catch (err) {
    console.error("❌ Error in verifyOrder:", err);
    res.status(500).json({ success: false, message: "Error verifying Razorpay payment" });
  }
};

// -------------------- LIST ORDERS (ADMIN) --------------------
export const listOrders = async (req, res) => {
  try {
    const orders = await orderModel.find().sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (err) {
    console.error("❌ Error in listOrders:", err);
    res.status(500).json({ success: false, message: "Error fetching orders" });
  }
};

// -------------------- USER ORDERS --------------------
export const userOrders = async (req, res) => {
  try {
    const { userId } = req.body;
    const orders = await orderModel.find({ userId }).sort({ createdAt: -1 });
    res.json({ success: true, data: orders });
  } catch (err) {
    console.error("❌ Error in userOrders:", err);
    res.status(500).json({ success: false, message: "Error fetching user orders" });
  }
};

// -------------------- UPDATE ORDER STATUS --------------------
export const updateStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;
    const order = await orderModel.findByIdAndUpdate(orderId, { status }, { new: true });
    res.json({ success: true, order });
  } catch (err) {
    console.error("❌ Error in updateStatus:", err);
    res.status(500).json({ success: false, message: "Error updating order status" });
  }
};
