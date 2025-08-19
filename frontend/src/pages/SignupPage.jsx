import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { signup } from '../store/slices/authSlice.js'

export default function SignupPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/'
  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (!name || !email || !password) { setError('All fields are required'); return }
    if (password.length < 6) { setError('Password must be at least 6 characters'); return }
    if (password !== confirm) { setError('Passwords do not match'); return }
    const res = await dispatch(signup({ name, email, password }))
    if (res.meta.requestStatus === 'fulfilled') navigate(from)
    else setError('Signup failed')
  }
  return (
    <form onSubmit={submit} className="container" style={{ maxWidth: 460 }}>
      <div className="card">
        <h2 style={{ marginTop: 0 }}>Create your account</h2>
        {error && <div className="pill" style={{ marginBottom: 10, background: '#fff3f5', color: '#c62828' }}>{error}</div>}
        <input className="input" placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} />
        <div style={{ height: 8 }} />
        <input className="input" placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <div style={{ height: 8 }} />
        <input className="input" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <div style={{ height: 8 }} />
        <input className="input" placeholder="Confirm password" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
        <div style={{ height: 12 }} />
        <button className="btn" type="submit">Sign up</button>
        <div style={{ height: 10 }} />
        <span className="muted">Already have an account? <Link to="/login">Login</Link></span>
      </div>
    </form>
  )
}


