import { Router } from 'express';
import { protect, admin } from '../middleware/auth.middleware.js';
import { upload } from '../services/cloudinary.service.js';
import { createProduct, getProducts, getProductById, updateProduct, deleteProduct, addReview } from '../controllers/product.controller.js';
import Coupon from '../models/Coupon.model.js';

const router = Router();

router.get('/', getProducts);
router.get('/:id', getProductById);
router.post('/', protect, admin, createProduct);
router.put('/:id', protect, admin, updateProduct);
router.delete('/:id', protect, admin, deleteProduct);

router.post('/:id/reviews', protect, addReview);

router.post('/upload', protect, admin, upload.array('images', 5), (req, res) => {
  const files = req.files || [];
  res.json(
    files.map((f) => ({ url: f.path, publicId: f.filename }))
  );
});

router.post('/apply-coupon', protect, async (req, res) => {
  const { code, total } = req.body
  const coupon = await Coupon.findOne({ code: code?.toUpperCase(), isActive: true })
  if (!coupon) return res.status(404).json({ message: 'Invalid coupon' })
  if (coupon.expiresAt && coupon.expiresAt < new Date()) return res.status(400).json({ message: 'Coupon expired' })
  const discounted = Math.max(0, Number(total) - (Number(total) * coupon.discountPercent) / 100)
  res.json({ discountedTotal: Number(discounted.toFixed(2)), discountPercent: coupon.discountPercent })
})

export default router;


