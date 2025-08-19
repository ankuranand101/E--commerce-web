import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../utils/api.js'
import { useDispatch } from 'react-redux'
import { addToCart } from '../store/slices/cartSlice.js'

export default function ProductDetailPage() {
  const { id } = useParams()
  const [p, setP] = useState(null)
  const dispatch = useDispatch()
  useEffect(() => { (async () => { const { data } = await api.get(`/products/${id}`); setP(data) })() }, [id])
  if (!p) return null
  return (
    <div className="cols-2">
      <div className="card" style={{ padding: 0 }}>
        <div className="product-media">
          <img src={p.images?.[0]?.url} alt={p.name} />
        </div>
      </div>
      <div className="card">
        <h2 style={{ marginTop: 0 }}>{p.name}</h2>
        <div className="price" style={{ fontSize: '1.25rem', marginBottom: 10 }}>₹{p.price}</div>
        <p className="muted" style={{ lineHeight: 1.7 }}>{p.description || 'Beautiful product to enhance your beauty routine.'}</p>
        <div style={{ height: 12 }} />
        <button className="btn" onClick={() => dispatch(addToCart({ product: p._id, name: p.name, price: p.price, image: p.images?.[0]?.url, qty: 1 }))}>Add to cart</button>
      </div>
    </div>
  )
}


