import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import InputField from '../components/InputField'

export default function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }))

  const validate = () => {
    const errs = {}
    if (!form.email) errs.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email'
    if (!form.password) errs.password = 'Password is required'
    else if (form.password.length < 6) errs.password = 'At least 6 characters'
    return errs
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)

    // Check against stored user
    const stored = JSON.parse(localStorage.getItem('devtask_user') || '{}')
    setTimeout(() => {
      setLoading(false)
      if (stored.email === form.email) {
        navigate('/account')
      } else {
        setErrors({ email: 'No account found with this email' })
      }
    }, 800)
  }

  return (
    <div className="auth-screen page-enter">
      <div className="status-bar">
        <span style={{ color: '#6B7280', fontSize: 12, fontWeight: 600 }}>9:41</span>
      </div>

      <div className="auth-header">
        <button className="back-btn" onClick={() => navigate('/')}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M19 12H5M5 12l7-7M5 12l7 7"/>
          </svg>
          Back
        </button>
      </div>

      <div className="auth-card">
        <h1 className="auth-title">Welcome back 👋</h1>
        <p className="auth-subtitle">Sign in to your devtask account</p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <InputField
              label="Email address"
              type="email"
              value={form.email}
              onChange={set('email')}
              error={errors.email}
              autoComplete="email"
            />
            <InputField
              label="Password"
              type="password"
              value={form.password}
              onChange={set('password')}
              error={errors.password}
              autoComplete="current-password"
            />
          </div>

          <div style={{ textAlign: 'right', marginBottom: 24, marginTop: -8 }}>
            <button
              type="button"
              style={{ background: 'none', border: 'none', color: 'var(--purple)', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}
            >
              Forgot password?
            </button>
          </div>

          <Button type="submit" variant="primary" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign in'}
          </Button>
        </form>

        <p className="form-footer" style={{ marginTop: 20 }}>
          Don't have an account?{' '}
          <button onClick={() => navigate('/register')}>Create one</button>
        </p>
      </div>
    </div>
  )
}
