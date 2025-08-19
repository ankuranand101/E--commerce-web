import { useEffect, useState } from 'react'
import api from '../../utils/api.js'

export default function AdminDashboard() {
  const [products, setProducts] = useState([])
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [description, setDescription] = useState('')
  const [files, setFiles] = useState([])
  const [images, setImages] = useState([]) // [{url, publicId}]
  const [uploadError, setUploadError] = useState('')

  const load = async () => {
    const { data } = await api.get('/products')
    setProducts(data.items)
  }
  useEffect(() => { load() }, [])

  const add = async () => {
    await api.post('/products', { name, price: Number(price), description, images })
    setName(''); setPrice(''); setDescription(''); setFiles([]); setImages([]); setUploadError('')
    await load()
  }

  const del = async (id) => { await api.delete(`/products/${id}`); await load() }

  return (
    <div className="grid" style={{ gridTemplateColumns: '1fr 2fr' }}>
      <div className="card">
        <h3>Add Product</h3>
        <input className="input" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <div style={{ height: 8 }} />
        <input className="input" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} />
        <div style={{ height: 8 }} />
        <textarea className="input" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
        <div style={{ height: 8 }} />
        <input type="file" accept="image/*" multiple onChange={(e) => setFiles(Array.from(e.target.files || []))} />
        <div style={{ height: 8 }} />
        <button className="btn outline" onClick={async () => {
          setUploadError('')
          if (!files.length) { setUploadError('Select images first'); return }
          const form = new FormData()
          files.forEach(f => form.append('images', f))
          try {
            const { data } = await api.post('/upload', form, { headers: { 'Content-Type': 'multipart/form-data' } })
            setImages(data)
          } catch (e) {
            const msg = e?.response?.data?.message || e?.message || 'Upload failed'
            setUploadError(msg)
          }
        }}>Upload Images</button>
        {uploadError && <div className="muted" style={{ color: '#c62828', marginTop: 6 }}>{uploadError}</div>}
        {!!images.length && (
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
            {images.map((img, idx) => (
              <div key={idx} className="product-media" style={{ width: 80, borderRadius: 8, overflow: 'hidden', position:'relative' }}>
                <img src={img.url} alt="preview" />
              </div>
            ))}
          </div>
        )}
        <div style={{ height: 12 }} />
        <button className="btn" onClick={add}>Save</button>
      </div>
      <div>
        <h3>Products</h3>
        {products.map(p => (
          <div key={p._id} className="card" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ flex: 1 }}>{p.name}</div>
            <div>₹{p.price}</div>
            <button className="btn" onClick={() => del(p._id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  )
}


