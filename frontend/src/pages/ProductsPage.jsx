import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../utils/api.js'
import { useDispatch } from 'react-redux'
import { addToCart } from '../store/slices/cartSlice.js'

export default function ProductsPage() {
  const [items, setItems] = useState([])
  const [keyword, setKeyword] = useState('')
  const dispatch = useDispatch()
  useEffect(() => { (async () => {
    const { data } = await api.get('/products', { params: { keyword } })
    setItems(data.items)
  })() }, [keyword])
  return (
    <div>
      <div className="toolbar">
        <input className="input" placeholder="Search products..." value={keyword} onChange={(e) => setKeyword(e.target.value)} />
      </div>
      <div className="grid">
        {items.map(p => (
          <div className="card product-card" key={p._id}>
            <div className="product-media">
              <img src={p.images?.[0]?.url} alt={p.name} />
            </div>
            <div className="product-body">
              <h4 style={{ margin: '0 0 6px' }}>{p.name}</h4>
              <div className="muted" style={{ marginBottom: 10 }}>Beauty</div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div className="price">₹{p.price}</div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <Link className="btn" to={`/product/${p._id}`}>View</Link>
                  <button className="btn" onClick={() => dispatch(addToCart({ product: p._id, name: p.name, price: p.price, image: p.images?.[0]?.url, qty: 1 }))}>Add</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


