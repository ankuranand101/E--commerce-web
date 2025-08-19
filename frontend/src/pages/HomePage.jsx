import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <section>
      <div className="hero">
        <h1 className="hero-title">Glow with Churi Wala LKR</h1>
        <p className="hero-subtitle">Premium beauty, skincare, and accessories curated to make every day a little more radiant.</p>
        <div style={{ display: 'flex', gap: 12 }}>
          <Link className="btn" to="/products">Start Shopping</Link>
          <Link className="btn outline" to="/about">Learn More</Link>
        </div>
      </div>
    </section>
  )
}


