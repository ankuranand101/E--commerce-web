# Churi Wala LKR (MERN E-commerce)

Full-stack MERN e-commerce app for beauty products. Includes admin and customer flows, JWT auth, Razorpay payments, Cloudinary uploads, Nodemailer emails.

## Stack
- Frontend: React + Vite, React Router, Redux Toolkit, Axios
- Backend: Node.js, Express.js, JWT, Mongoose, Multer, Cloudinary, Nodemailer, Razorpay
- DB: MongoDB Atlas

## Quick Start

1) Prerequisites
- Node 18+
- MongoDB Atlas URI (provided)

2) Configure env
- Create `backend/.env` with your credentials (MongoDB provided in prompt).

3) Install and seed
```
npm run install:all
npm run seed
```

4) Run dev (concurrently runs backend and frontend)
```
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## Accounts
- Admin (seeded): admin@churiwala.com / admin123

## Scripts
- `npm run seed` – seeds sample categories and products
- `npm run dev` – runs backend (port 5000) and frontend (port 5173)

## API (high-level)
- Auth: `POST /api/auth/register`, `POST /api/auth/login`, `GET/PUT /api/auth/profile`
- Users: wishlist/cart endpoints under `/api/users`
- Categories: CRUD under `/api/categories` (admin)
- Products: list/detail, CRUD (admin), reviews, upload, apply-coupon
- Orders: `POST /api/orders`, `GET /api/orders/mine`, `GET /api/orders/:id`, admin list/update status
- Payments: Razorpay key/order/verify under `/api/payments`

## Deployment Notes
- Frontend: Deploy to Vercel/Netlify. Build in `frontend`: `npm run build`.
- Backend: Deploy to Render/Heroku. Set env vars from `.env`.
