import { Router } from 'express';
import { protect, admin } from '../middleware/auth.middleware.js';
import { createOrder, getMyOrders, getOrderById, listOrders, updateOrderStatus, requestReturn } from '../controllers/order.controller.js';

const router = Router();

router.post('/', protect, createOrder);
router.get('/mine', protect, getMyOrders);
router.get('/:id', protect, getOrderById);
router.put('/:id/status', protect, admin, updateOrderStatus);
router.post('/:id/return', protect, requestReturn);
router.get('/', protect, admin, listOrders);

export default router;


