import asyncHandler from 'express-async-handler';
import Order from '../models/Order.model.js';
import User from '../models/User.model.js';
import { sendEmail } from '../services/email.service.js';

export const createOrder = asyncHandler(async (req, res) => {
  const { orderItems, shippingAddress, paymentMethod, itemsPrice, totalPrice } = req.body;
  if (!Array.isArray(orderItems) || orderItems.length === 0) {
    res.status(400); throw new Error('No order items');
  }
  const requiredFields = ['fullName','phone','line1','city','state','postalCode'];
  const missing = requiredFields.filter((k) => !shippingAddress?.[k]);
  if (missing.length) { res.status(400); throw new Error(`Missing address fields: ${missing.join(', ')}`); }
  if (!paymentMethod || !['COD','ONLINE'].includes(paymentMethod)) {
    res.status(400); throw new Error('Invalid payment method');
  }
  if (typeof itemsPrice !== 'number' || typeof totalPrice !== 'number') {
    res.status(400); throw new Error('Invalid price totals');
  }
  const normalizedAddress = {
    fullName: String(shippingAddress.fullName || '').trim(),
    phone: String(shippingAddress.phone || '').trim(),
    line1: String(shippingAddress.line1 || '').trim(),
    line2: String(shippingAddress.line2 || '').trim(),
    city: String(shippingAddress.city || '').trim(),
    state: String(shippingAddress.state || '').trim(),
    postalCode: String(shippingAddress.postalCode || '').trim(),
    country: String(shippingAddress.country || 'IN').trim()
  };

  // Persist order with explicit shippingAddress
  const order = await Order.create({
    user: req.user._id,
    orderItems,
    shippingAddress: normalizedAddress,
    paymentMethod,
    itemsPrice,
    totalPrice
  });

  // Save address on user profile if new
  try {
    const user = await User.findById(req.user._id);
    const exists = user.addresses?.some((a) => (
      a.line1?.toLowerCase() === normalizedAddress.line1.toLowerCase() &&
      a.postalCode === normalizedAddress.postalCode
    ));
    if (!exists) {
      user.addresses = user.addresses || [];
      user.addresses.push(normalizedAddress);
      await user.save();
    }
  } catch {}
  try {
    await sendEmail({
      to: req.user.email,
      subject: `Order Placed - ${order._id}`,
      html: `<p>Thank you for your order. Order ID: ${order._id}</p>`
    });
  } catch {}
  res.status(201).json(order);
});

export const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort('-createdAt');
  res.json(orders);
});

export const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email');
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  if (!req.user.isAdmin && String(order.user._id) !== String(req.user._id)) {
    res.status(403);
    throw new Error('Access denied');
  }
  res.json(order);
});

export const listOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find().populate('user', 'name email').sort('-createdAt');
  res.json(orders);
});

export const updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'email');
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  order.status = req.body.status ?? order.status;
  if (order.status === 'Delivered') order.deliveredAt = new Date();
  await order.save();
  try {
    await sendEmail({
      to: order.user.email,
      subject: `Order ${order._id} status updated`,
      html: `<p>Your order status is now: ${order.status}</p>`
    });
  } catch {}
  res.json(order);
});

export const requestReturn = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  if (String(order.user) !== String(req.user._id)) {
    res.status(403);
    throw new Error('Access denied');
  }
  order.returnRequested = true;
  order.status = 'Returned';
  await order.save();
  res.json({ message: 'Return requested' });
});


