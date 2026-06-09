import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div className="landing-screen page-enter">
      <div className="status-bar dark">
        <span>9:41</span>
        <span style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <svg width="16" height="12" viewBox="0 0 16 12" fill="white">
            <rect x="0" y="3" width="3" height="9" rx="1" opacity="0.4"/>
            <rect x="4.5" y="2" width="3" height="10" rx="1" opacity="0.6"/>
            <rect x="9" y="0" width="3" height="12" rx="1"/>
            <rect x="14" y="4" width="2" height="8" rx="1" opacity="0.3"/>
          </svg>
          <svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="white" strokeWidth="1.5">
            <path d="M8 2.5C10.5 2.5 12.7 3.7 14 5.5" opacity="0.4"/>
            <path d="M8 2.5C6.5 2.5 5.2 3.1 4.3 4.1"/>
            <path d="M8 2.5C9 2.5 9.9 2.9 10.5 3.6"/>
            <circle cx="8" cy="9" r="1" fill="white" stroke="none"/>
          </svg>
          <svg width="25" height="12" viewBox="0 0 25 12" fill="white">
            <rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke="white" strokeOpacity="0.35" fill="none"/>
            <rect x="2" y="2" width="16" height="8" rx="2" fill="white"/>
            <path d="M23 4v4a2 2 0 000-4z"/>
          </svg>
        </span>
      </div>

      <div className="landing-hero">
        <div className="brand-mark">
          <svg viewBox="0 0 38 38">
            <path d="M6 30L19 8L32 30H6Z" opacity="0.9"/>
            <circle cx="19" cy="22" r="5" fill="rgba(255,255,255,0.4)"/>
          </svg>
        </div>

        <div className="landing-tagline">
          Manage tasks<br />the smart way
        </div>
        <p className="landing-sub">
          Organize work, track progress, and collaborate — all in one elegant workspace.
        </p>

        <div className="landing-dots">
          <span className="active" />
          <span />
          <span />
        </div>
      </div>

      <div className="landing-cta">
        <Button variant="ghost" onClick={() => navigate('/register')}>
          Create an account
        </Button>
        <Button
          variant="primary"
          style={{ background: 'white', color: '#5B21B6', boxShadow: '0 2px 12px rgba(0,0,0,0.15)' }}
          onClick={() => navigate('/login')}
        >
          Sign in
        </Button>
      </div>
    </div>
  )
}
