import { useSelector, useDispatch } from 'react-redux'
import { removeFromCart, updateQty } from '../store/slices/cartSlice.js'
import { Link } from 'react-router-dom'

export default function CartPage() {
  const { items } = useSelector((s) => s.cart)
  const dispatch = useDispatch()
  const subtotal = items.reduce((a, i) => a + i.price * i.qty, 0)
  return (
    <div>
      <h2 style={{ marginBottom: 12 }}>Your Cart</h2>
      {items.length === 0 && <p className="muted">Your cart is empty. <Link to="/products">Shop now</Link></p>}
      {items.map(i => (
        <div key={i.product} className="card" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div className="product-media" style={{ width: 80, borderRadius: 10, overflow: 'hidden' }}>
            <img src={i.image} alt={i.name} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600 }}>{i.name}</div>
            <div className="price">₹{i.price}</div>
          </div>
          <input className="input" style={{ width: 90 }} type="number" min="1" value={i.qty} onChange={(e) => dispatch(updateQty({ product: i.product, qty: Number(e.target.value) }))} />
          <button className="btn" onClick={() => dispatch(removeFromCart(i.product))}>Remove</button>
        </div>
      ))}
      {items.length > 0 && (
        <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontWeight: 600 }}>Subtotal: ₹{subtotal}</div>
          <Link className="btn" to="/checkout">Proceed to Checkout</Link>
        </div>
      )}
    </div>
  )
}


