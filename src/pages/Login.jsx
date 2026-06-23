import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { user } from '../data/mockData'

export default function Login() {
  const { login } = useApp()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const quickLogin = () => {
    const r = login(user.email, user.password)
    if (r.ok) navigate('/app')
  }

  const submit = (e) => {
    e.preventDefault()
    const r = login(email, password)
    if (!r.ok) { setError(r.error); return }
    navigate('/app')
  }

  return (
    <div className="login-page">
      <Link to="/" className="login-logo logo">MedCare</Link>
      <div className="login-card">
        <h1>Welcome back</h1>
        <p className="login-sub">Sign in to manage your health</p>
        <button type="button" className="preset-btn" onClick={quickLogin}>
          <strong>Demo patient</strong>
          <span>Sarah Mitchell · patient@demo.com</span>
        </button>
        <form className="login-form" onSubmit={submit}>
          {error && <div className="form-error">{error}</div>}
          <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="patient@demo.com" /></label>
          <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="demo123" /></label>
          <button type="submit" className="btn btn-primary btn-full">Sign in</button>
        </form>
        <p className="login-hint">Password <code>demo123</code> · <Link to="/">Back</Link></p>
      </div>
    </div>
  )
}
