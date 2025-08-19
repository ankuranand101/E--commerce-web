import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { login } from '../store/slices/authSlice.js'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/'
  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (!email || !password) { setError('Enter email and password'); return }
    const res = await dispatch(login({ email, password }))
    if (res.meta.requestStatus === 'fulfilled') navigate(from)
    else setError('Invalid email or password')
  }
  return (
    <form onSubmit={submit} className="container" style={{ maxWidth: 460 }}>
      <div className="card">
        <h2 style={{ marginTop: 0 }}>Login</h2>
        {error && <div className="pill" style={{ marginBottom: 10, background: '#fff3f5', color: '#c62828' }}>{error}</div>}
        <input className="input" placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <div style={{ height: 8 }} />
        <input className="input" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <div style={{ height: 12 }} />
        <button className="btn">Login</button>
        <div style={{ height: 10 }} />
        <span className="muted">New here? <Link to="/signup">Create an account</Link></span>
      </div>
    </form>
  )
}


