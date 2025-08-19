import mongoose from 'mongoose';

const couponSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true },
    discountPercent: { type: Number, required: true, min: 1, max: 90 },
    isActive: { type: Boolean, default: true },
    expiresAt: { type: Date }
  },
  { timestamps: true }
);

export default mongoose.model('Coupon', couponSchema);


