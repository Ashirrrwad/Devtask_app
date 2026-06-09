import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import InputField from '../components/InputField'
import RadioGroup from '../components/RadioGroup'

const AGENCY_OPTIONS = [
  { value: 'freelancer', label: 'Freelancer' },
  { value: 'startup',    label: 'Startup' },
  { value: 'agency',     label: 'Agency' },
  { value: 'enterprise', label: 'Enterprise' },
]

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    fullName: '', phone: '', email: '',
    password: '', company: '', agency: ''
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const set = (field) => (e) => {
    setForm(f => ({ ...f, [field]: e.target.value }))
    if (errors[field]) setErrors(e => ({ ...e, [field]: '' }))
  }

  const validate = () => {
    const errs = {}
    if (!form.fullName.trim()) errs.fullName = 'Full name is required'
    if (!form.phone.trim()) errs.phone = 'Phone number is required'
    else if (!/^\+?[\d\s\-()]{7,}$/.test(form.phone)) errs.phone = 'Enter a valid phone number'
    if (!form.email) errs.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email'
    if (!form.password) errs.password = 'Password is required'
    else if (form.password.length < 6) errs.password = 'At least 6 characters'
    if (!form.company.trim()) errs.company = 'Company name is required'
    if (!form.agency) errs.agency = 'Please select an agency type'
    return errs
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)

    setTimeout(() => {
      localStorage.setItem('devtask_user', JSON.stringify({
        fullName: form.fullName,
        phone: form.phone,
        email: form.email,
        company: form.company,
        agency: form.agency,
        avatar: null,
        createdAt: new Date().toISOString(),
      }))
      setLoading(false)
      navigate('/account')
    }, 900)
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

      <div className="auth-card" style={{ marginBottom: 24 }}>
        <h1 className="auth-title">Create account</h1>
        <p className="auth-subtitle">Join devtask and get started today</p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <InputField
              label="Full name"
              type="text"
              value={form.fullName}
              onChange={set('fullName')}
              error={errors.fullName}
              autoComplete="name"
            />
            <InputField
              label="Phone number"
              type="tel"
              value={form.phone}
              onChange={set('phone')}
              error={errors.phone}
              autoComplete="tel"
            />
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
              autoComplete="new-password"
            />
            <InputField
              label="Company name"
              type="text"
              value={form.company}
              onChange={set('company')}
              error={errors.company}
              autoComplete="organization"
            />

            <div>
              <RadioGroup
                label="Agency type"
                options={AGENCY_OPTIONS}
                value={form.agency}
                onChange={(v) => {
                  setForm(f => ({ ...f, agency: v }))
                  if (errors.agency) setErrors(e => ({ ...e, agency: '' }))
                }}
              />
              {errors.agency && <span className="input-error" style={{ marginTop: 6, display: 'block' }}>{errors.agency}</span>}
            </div>
          </div>

          <Button type="submit" variant="primary" disabled={loading}>
            {loading ? 'Creating account…' : 'Create account'}
          </Button>
        </form>

        <p className="form-footer">
          Already have an account?{' '}
          <button onClick={() => navigate('/login')}>Sign in</button>
        </p>
      </div>
    </div>
  )
}
