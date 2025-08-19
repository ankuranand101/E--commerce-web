import dotenv from 'dotenv';
import mongoose from 'mongoose';
import User from '../src/models/User.model.js';
import Category from '../src/models/Category.model.js';
import Product from '../src/models/Product.model.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

const run = async () => {
  await mongoose.connect(MONGO_URI);
  console.log('Connected');
  await Promise.all([
    User.deleteMany({}),
    Category.deleteMany({}),
    Product.deleteMany({})
  ]);
  const admin = await User.create({ name: 'Admin', email: 'admin@churiwala.com', password: 'admin123', isAdmin: true });
  const categories = await Category.insertMany([
    { name: 'Lipsticks', slug: 'lipsticks' },
    { name: 'Skincare', slug: 'skincare' },
    { name: 'Accessories', slug: 'accessories' }
  ]);
  const lipstick = categories[0];
  await Product.insertMany([
    {
      name: 'Velvet Matte Lipstick',
      description: 'Long-lasting velvet matte finish',
      brand: 'Churi Cosmetics',
      price: 499,
      images: [ { url: 'https://placehold.co/600x600?text=Lipstick' } ],
      category: lipstick._id,
      countInStock: 50
    },
    {
      name: 'Hydrating Lip Balm',
      description: 'Nourishing lip balm with SPF',
      brand: 'Churi Care',
      price: 199,
      images: [ { url: 'https://placehold.co/600x600?text=Lip+Balm' } ],
      category: lipstick._id,
      countInStock: 100
    }
  ]);
  console.log('Seeded');
  await mongoose.disconnect();
};

run().catch((e) => {
  console.error(e);
  process.exit(1);
});


