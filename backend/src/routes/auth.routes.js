import { Router } from 'express';
import { login, register, getProfile, updateProfile, listUsers } from '../controllers/auth.controller.js';
import { protect, admin } from '../middleware/auth.middleware.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.get('/users', protect, admin, listUsers);

export default router;


