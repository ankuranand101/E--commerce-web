import { Router } from 'express';
import User from '../models/User.model.js';
import { protect } from '../middleware/auth.middleware.js';

const router = Router();

router.post('/wishlist/:productId', protect, async (req, res) => {
  const user = await User.findById(req.user._id);
  const productId = req.params.productId;
  const index = user.wishlist.findIndex((id) => String(id) === String(productId));
  if (index >= 0) user.wishlist.splice(index, 1);
  else user.wishlist.push(productId);
  await user.save();
  res.json(user.wishlist);
});

router.get('/wishlist', protect, async (req, res) => {
  const user = await User.findById(req.user._id).populate('wishlist');
  res.json(user.wishlist || []);
});

router.get('/cart', protect, async (req, res) => {
  const user = await User.findById(req.user._id)
  res.json(user.cartItems || [])
})

router.post('/cart', protect, async (req, res) => {
  const user = await User.findById(req.user._id)
  const item = req.body
  const existing = user.cartItems.find((i) => String(i.product) === String(item.product))
  if (existing) existing.qty += item.qty || 1
  else user.cartItems.push(item)
  await user.save()
  res.json(user.cartItems)
})

router.put('/cart', protect, async (req, res) => {
  const user = await User.findById(req.user._id)
  const { product, qty } = req.body
  const it = user.cartItems.find((i) => String(i.product) === String(product))
  if (it) it.qty = qty
  await user.save()
  res.json(user.cartItems)
})

router.delete('/cart/:productId', protect, async (req, res) => {
  const user = await User.findById(req.user._id)
  user.cartItems = user.cartItems.filter((i) => String(i.product) !== String(req.params.productId))
  await user.save()
  res.json(user.cartItems)
})

// Address management
router.get('/addresses', protect, async (req, res) => {
  const user = await User.findById(req.user._id)
  res.json(user.addresses || [])
})

router.post('/addresses', protect, async (req, res) => {
  const user = await User.findById(req.user._id)
  user.addresses = user.addresses || []
  const a = req.body || {}
  const address = {
    fullName: String(a.fullName || '').trim(),
    phone: String(a.phone || '').trim(),
    line1: String(a.line1 || '').trim(),
    line2: String(a.line2 || '').trim(),
    city: String(a.city || '').trim(),
    state: String(a.state || '').trim(),
    postalCode: String(a.postalCode || '').trim(),
    country: String(a.country || 'IN').trim()
  }
  user.addresses.push(address)
  await user.save()
  res.status(201).json(user.addresses)
})

router.put('/addresses/:index', protect, async (req, res) => {
  const idx = Number(req.params.index)
  const user = await User.findById(req.user._id)
  if (!user.addresses || idx < 0 || idx >= user.addresses.length) return res.status(404).json({ message: 'Address not found' })
  user.addresses[idx] = { ...user.addresses[idx]._doc, ...req.body }
  await user.save()
  res.json(user.addresses)
})

router.delete('/addresses/:index', protect, async (req, res) => {
  const idx = Number(req.params.index)
  const user = await User.findById(req.user._id)
  if (!user.addresses || idx < 0 || idx >= user.addresses.length) return res.status(404).json({ message: 'Address not found' })
  user.addresses.splice(idx, 1)
  await user.save()
  res.json(user.addresses)
})

export default router;


