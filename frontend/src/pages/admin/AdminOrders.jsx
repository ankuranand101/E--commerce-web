import { useEffect, useState } from 'react'
import api from '../../utils/api.js'

export default function AdminOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = async () => {
    setLoading(true); setError('')
    try {
      const { data } = await api.get('/orders')
      setOrders(data)
    } catch (e) {
      setError(e?.response?.data?.message || e?.message || 'Failed to load orders')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  return (
    <div>
      <h2>All Orders</h2>
      {loading && <div className="muted">Loading...</div>}
      {error && <div className="pill" style={{ background: '#fff3f5', color: '#c62828' }}>{error}</div>}
      {orders.map(o => (
        <div key={o._id} className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
            <div>
              <div><strong>Order:</strong> {o._id}</div>
              <div className="muted">User: {o.user?.name} ({o.user?.email})</div>
            </div>
            <div>
              <div><strong>Status:</strong> {o.status}</div>
              <div className="muted">Total: ₹{o.totalPrice}</div>
            </div>
          </div>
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


