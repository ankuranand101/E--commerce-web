import { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import api from '../utils/api.js'
import { clearCart } from '../store/slices/cartSlice.js'
import { useNavigate } from 'react-router-dom'

export default function CheckoutPage() {
  const { items } = useSelector((s) => s.cart)
  const [address, setAddress] = useState({ fullName: '', phone: '', line1: '', city: '', state: '', postalCode: '' })
  const [paymentMethod, setPaymentMethod] = useState('COD')
  const [error, setError] = useState('')
  const [savedAddresses, setSavedAddresses] = useState([])
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const total = items.reduce((a, i) => a + i.price * i.qty, 0)

  useEffect(() => { (async () => {
    try { const { data } = await api.get('/users/addresses'); setSavedAddresses(data || []) } catch {}
  })() }, [])

  const loadScript = (src) => new Promise((resolve) => { const s = document.createElement('script'); s.src = src; s.onload = resolve; document.body.appendChild(s) })

  const placeOrder = async () => {
    setError('')
    const required = ['fullName','phone','line1','city','state','postalCode']
    const missing = required.filter((k) => !address[k])
    if (items.length === 0) { setError('Your cart is empty'); return }
    if (missing.length) { setError(`Missing: ${missing.join(', ')}`); return }
    const orderPayload = {
      orderItems: items,
      shippingAddress: address,
      paymentMethod,
      itemsPrice: total,
      totalPrice: total
    }
    const { data: created } = await api.post('/orders', orderPayload)
    try {
      // Save address to profile if not present
      const exists = savedAddresses.some((a) => a.line1 === address.line1 && a.postalCode === address.postalCode)
      if (!exists) await api.post('/users/addresses', address)
    } catch {}
    if (paymentMethod === 'ONLINE') {
      await loadScript('https://checkout.razorpay.com/v1/checkout.js')
      const { data: keyData } = await api.get('/payments/razorpay/key')
      if (!keyData.configured) { setError('Online payment not configured. Please try Cash on Delivery.'); return }
      const { data: rpOrder } = await api.post('/payments/razorpay/order', { amount: total, receipt: created._id })
      const options = {
        key: keyData.key,
        amount: rpOrder.amount,
        currency: rpOrder.currency,
        name: 'Churi Wala LKR',
        order_id: rpOrder.id,
        handler: async (response) => {
          await api.post('/payments/razorpay/verify', { ...response, orderId: created._id })
          dispatch(clearCart())
          navigate('/orders')
        },
        prefill: {},
        theme: { color: '#e91e63' }
      }
      // eslint-disable-next-line no-undef
      const rzp = new window.Razorpay(options)
      rzp.open()
      return
    }
    dispatch(clearCart())
    navigate('/orders')
    return created
  }

  return (
    <div className="cols-2">
      <div className="card">
        <h3>Delivery Address</h3>
        {['fullName','phone','line1','city','state','postalCode'].map(k => (
          <input key={k} className="input" placeholder={k} style={{ marginBottom: 8 }} value={address[k]} onChange={(e) => setAddress({ ...address, [k]: e.target.value })} />
        ))}
        <h3>Payment</h3>
        <label><input type="radio" checked={paymentMethod==='COD'} onChange={() => setPaymentMethod('COD')} /> Cash on Delivery</label>
        <br />
        <label><input type="radio" checked={paymentMethod==='ONLINE'} onChange={() => setPaymentMethod('ONLINE')} /> Online (Razorpay)</label>
      </div>
      <div className="card">
        <h3>Summary</h3>
        {error && <div className="pill" style={{ marginBottom: 10, background: '#fff3f5', color: '#c62828' }}>{error}</div>}
        <div>Total: ₹{total}</div>
        <button className="btn" onClick={placeOrder}>Place Order</button>
      </div>
    </div>
  )
}


