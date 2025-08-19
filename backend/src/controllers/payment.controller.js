import asyncHandler from 'express-async-handler';
import crypto from 'crypto';
import { razorpay } from '../services/razorpay.service.js';
import Order from '../models/Order.model.js';

export const getRazorpayKey = asyncHandler(async (req, res) => {
  const key = process.env.RAZORPAY_KEY_ID || '';
  res.json({ key, configured: Boolean(key) });
});

export const createRazorpayOrder = asyncHandler(async (req, res) => {
  const { amount, currency = 'INR', receipt } = req.body;
  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    res.status(400);
    throw new Error('Razorpay is not configured. Please set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET.');
  }
  try {
    const order = await razorpay.orders.create({ amount: Math.round(amount * 100), currency, receipt });
    res.json(order);
  } catch (e) {
    res.status(400);
    throw new Error(e?.message || 'Failed to create Razorpay order');
  }
});

export const verifyRazorpaySignature = asyncHandler(async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body;
  if (!process.env.RAZORPAY_KEY_SECRET) {
    res.status(400);
    throw new Error('Razorpay is not configured.');
  }
  const hmac = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET);
  hmac.update(`${razorpay_order_id}|${razorpay_payment_id}`);
  const digest = hmac.digest('hex');
  if (digest !== razorpay_signature) {
    res.status(400);
    throw new Error('Invalid signature');
  }
  const order = await Order.findById(orderId);
  if (order) {
    order.isPaid = true;
    order.paidAt = new Date();
    order.paymentResult = { razorpay_order_id, razorpay_payment_id, razorpay_signature, status: 'paid' };
    await order.save();
  }
  res.json({ success: true });
});


