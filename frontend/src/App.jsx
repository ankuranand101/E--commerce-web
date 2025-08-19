import { Routes, Route, Link, Navigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from './store/slices/authSlice.js'
import HomePage from './pages/HomePage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import SignupPage from './pages/SignupPage.jsx'
import ProductsPage from './pages/ProductsPage.jsx'
import ProductDetailPage from './pages/ProductDetailPage.jsx'
import CartPage from './pages/CartPage.jsx'
import CheckoutPage from './pages/CheckoutPage.jsx'
import OrdersPage from './pages/OrdersPage.jsx'
import AdminDashboard from './pages/admin/AdminDashboard.jsx'
import AdminOrders from './pages/admin/AdminOrders.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import AboutPage from './pages/AboutPage.jsx'

export default function App() {
  const cartCount = useSelector((s) => s.cart.items.length)
  const { user } = useSelector((s) => s.auth)
  const dispatch = useDispatch()
  return (
    <div>
      <header className="container" style={{ marginTop: '0.8rem' }}>
        <nav className="nav">
          <Link to="/" className="brand">Churi Wala LKR</Link>
          <div className="spacer" />
          <Link to="/products">Products</Link>
          <Link to="/about">About</Link>
          <Link to="/cart" className="pill">Cart <span>{cartCount}</span></Link>
          {!user && (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup">Sign up</Link>
            </>
          )}
          {user && !user.isAdmin && (
            <>
              <Link to="/orders">My Orders</Link>
            </>
          )}
          {user && user.isAdmin && (
            <>
              <Link to="/admin">Admin</Link>
              <Link to="/admin/orders">Orders</Link>
              <button className="btn outline" onClick={() => dispatch(logout())}>Logout</button>
            </>
          )}
        </nav>
      </header>
      <main className="container" style={{ paddingTop: '1.2rem', paddingBottom: '2rem' }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} />
          <Route path="/orders" element={<ProtectedRoute><OrdersPage /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/orders" element={<ProtectedRoute adminOnly><AdminOrders /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="container" style={{ color: 'var(--muted)', paddingBottom: '2rem' }}>© {new Date().getFullYear()} Churi Wala LKR</footer>
    </div>
  )
}


