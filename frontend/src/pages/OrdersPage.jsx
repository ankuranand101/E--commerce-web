import { useEffect, useState } from 'react'
import api from '../utils/api.js'

export default function OrdersPage() {
  const [orders, setOrders] = useState([])
  useEffect(() => { (async () => { const { data } = await api.get('/orders/mine'); setOrders(data) })() }, [])
  return (
    <div>
      <h2>My Orders</h2>
      {orders.map(o => (
        <div className="card" key={o._id}>
          <div>ID: {o._id}</div>
          <div>Status: {o.status}</div>
          <div>Total: ₹{o.totalPrice}</div>
          {o.shippingAddress && (
            <div className="muted" style={{ marginTop: 6 }}>
              Ship to: {o.shippingAddress.fullName}, {o.shippingAddress.line1}{o.shippingAddress.line2 ? ', '+o.shippingAddress.line2 : ''}, {o.shippingAddress.city}, {o.shippingAddress.state} {o.shippingAddress.postalCode}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}


