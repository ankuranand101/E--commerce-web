import { Router } from 'express';
import { protect, admin } from '../middleware/auth.middleware.js';
import { createCategory, getCategories, updateCategory, deleteCategory } from '../controllers/category.controller.js';

const router = Router();

router.get('/', getCategories);
router.post('/', protect, admin, createCategory);
router.put('/:id', protect, admin, updateCategory);
router.delete('/:id', protect, admin, deleteCategory);

export default router;


