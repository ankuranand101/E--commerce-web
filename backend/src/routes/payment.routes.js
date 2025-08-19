import { Router } from 'express';
import { protect } from '../middleware/auth.middleware.js';
import { getRazorpayKey, createRazorpayOrder, verifyRazorpaySignature } from '../controllers/payment.controller.js';

const router = Router();

router.post('/razorpay/order', protect, createRazorpayOrder);
router.post('/razorpay/verify', protect, verifyRazorpaySignature);
router.get('/razorpay/key', protect, getRazorpayKey);

export default router;


