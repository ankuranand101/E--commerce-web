import { Router } from 'express';
import { protect, admin } from '../middleware/auth.middleware.js';
import { upload, cloudinaryClient } from '../services/cloudinary.service.js';

const router = Router();

router.post('/', protect, admin, (req, res, next) => {
  upload.array('images', 10)(req, res, function (err) {
    if (err) {
      return res.status(400).json({ message: err.message || 'Upload failed' })
    }
    const files = req.files || []
    const base = `${req.protocol}://${req.get('host')}`
    const mapped = files.map((f) => {
      // cloudinary returns https URLs in f.path; diskStorage gives local file path like C:\...\uploads\file.jpg
      const isHttp = /^https?:\/\//i.test(f.path)
      const url = isHttp ? f.path : `${base}/uploads/${f.filename}`
      return { url, publicId: f.filename }
    })
    return res.json(mapped)
  })
});

router.delete('/:publicId', protect, admin, async (req, res) => {
  await cloudinaryClient.uploader.destroy(req.params.publicId);
  res.json({ success: true });
});

export default router;


