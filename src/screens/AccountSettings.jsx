import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function AccountSettings() {
  const navigate = useNavigate()
  const fileRef = useRef()
  const [user, setUser] = useState(null)
  const [toast, setToast] = useState('')
  const [showToast, setShowToast] = useState(false)

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('devtask_user') || '{}')
    setUser(stored)
  }, [])

  const showMsg = (msg) => {
    setToast(msg)
    setShowToast(true)
    setTimeout(() => setShowToast(false), 2000)
  }

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      const updated = { ...user, avatar: ev.target.result }
      setUser(updated)
      localStorage.setItem('devtask_user', JSON.stringify(updated))
      showMsg('Photo updated')
    }
    reader.readAsDataURL(file)
  }

  const initials = user?.fullName
    ? user.fullName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
    : '?'

  return (
    <div className="accsettings-screen page-enter">
      {/* Status bar */}
      <div className="accsettings-statusbar">
        <span>9:41</span>
        <span style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
          <svg width="15" height="11" viewBox="0 0 15 11" fill="#111">
            <rect x="0" y="2.5" width="2.5" height="8.5" rx="0.8" opacity="0.35"/>
            <rect x="4"   y="1.5" width="2.5" height="9.5" rx="0.8" opacity="0.55"/>
            <rect x="8"   y="0"   width="2.5" height="11"  rx="0.8"/>
            <rect x="12.5" y="3.5" width="1.8" height="7.5" rx="0.5" opacity="0.25"/>
          </svg>
          <svg width="15" height="11" viewBox="0 0 15 11" fill="none" stroke="#111" strokeWidth="1.4">
            <path d="M7.5 2C10 2 12.2 3.1 13.5 4.8" opacity="0.35"/>
            <path d="M7.5 2C5.8 2 4.3 2.7 3.2 3.9"/>
            <path d="M7.5 2C8.8 2 9.9 2.5 10.7 3.4"/>
            <circle cx="7.5" cy="8.5" r="1" fill="#111" stroke="none"/>
          </svg>
          <svg width="24" height="11" viewBox="0 0 24 11" fill="none">
            <rect x="0.5" y="0.5" width="20" height="10" rx="3" stroke="#111" strokeOpacity="0.3"/>
            <rect x="2" y="2" width="15" height="7" rx="1.5" fill="#111"/>
            <path d="M22 3.5v4a1.8 1.8 0 000-4z" fill="#111" opacity="0.4"/>
          </svg>
        </span>
      </div>

      {/* Header title */}
      <div className="accsettings-header">
        <h1 className="accsettings-title">Account Settings</h1>
      </div>

      {/* Top dashed divider */}
      <div className="accsettings-dash-divider" />

      {/* Avatar + info row */}
      <div className="accsettings-user-row">
        <div className="accsettings-avatar-wrap">
          <div className="accsettings-avatar">
            {user?.avatar
              ? <img src={user.avatar} alt={user?.fullName} />
              : <span className="accsettings-initials">{initials}</span>
            }
          </div>
          {/* Camera badge */}
          <button
            className="accsettings-camera-badge"
            onClick={() => fileRef.current?.click()}
            title="Change photo"
          >
            <svg viewBox="0 0 24 24" width="11" height="11" fill="white">
              <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/>
              <circle cx="12" cy="13" r="3.5" fill="rgba(255,255,255,0.25)"/>
            </svg>
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={handleAvatarUpload}
          />
        </div>

        <div className="accsettings-user-info">
          <div className="accsettings-name">{user?.fullName || 'Your Name'}</div>
          <div className="accsettings-email">{user?.email || 'email@example.com'}</div>
        </div>
      </div>

      {/* Bio / description text */}
      <div className="accsettings-bio">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor
        Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
      </div>

      {/* Bottom dashed divider */}
      <div className="accsettings-dash-divider" style={{ marginTop: 20 }} />

      {/* Continue to full profile button */}
      <div className="accsettings-actions">
        <button
          className="accsettings-profile-btn"
          onClick={() => navigate('/profile')}
        >
          View full profile
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="16" height="16">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </button>
        <button
          className="accsettings-logout-btn"
          onClick={() => {
            showMsg('Signed out')
            setTimeout(() => navigate('/'), 1200)
          }}
        >
          Sign out
        </button>
      </div>

      <div className={`toast${showToast ? ' show' : ''}`}>{toast}</div>
    </div>
  )
}
