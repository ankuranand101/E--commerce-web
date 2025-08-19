import asyncHandler from 'express-async-handler';
import slugify from 'slugify';
import Category from '../models/Category.model.js';

export const createCategory = asyncHandler(async (req, res) => {
  const { name } = req.body;
  const slug = slugify(name, { lower: true });
  const exists = await Category.findOne({ slug });
  if (exists) {
    res.status(400);
    throw new Error('Category already exists');
  }
  const category = await Category.create({ name, slug });
  res.status(201).json(category);
});

export const getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find().sort('name');
  res.json(categories);
});

export const updateCategory = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { name } = req.body;
  const category = await Category.findById(id);
  if (!category) {
    res.status(404);
    throw new Error('Category not found');
  }
  category.name = name ?? category.name;
  category.slug = slugify(category.name, { lower: true });
  await category.save();
  res.json(category);
});

export const deleteCategory = asyncHandler(async (req, res) => {
  await Category.findByIdAndDelete(req.params.id);
  res.json({ message: 'Category deleted' });
});


