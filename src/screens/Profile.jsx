import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function IconUser() {
  return (
    <>
      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" fill="none" stroke="currentColor" strokeWidth="2"/>
      <circle cx="12" cy="7" r="4" fill="none" stroke="currentColor" strokeWidth="2"/>
    </>
  )
}
function IconMail() {
  return (
    <>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" fill="none" stroke="currentColor" strokeWidth="2"/>
      <polyline points="22,6 12,13 2,6" fill="none" stroke="currentColor" strokeWidth="2"/>
    </>
  )
}
function IconPhone() {
  return (
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81 19.79 19.79 0 01.03 2.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92v2z" fill="none" stroke="currentColor" strokeWidth="2"/>
  )
}
function IconBuilding() {
  return (
    <>
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" fill="none" stroke="currentColor" strokeWidth="2"/>
      <polyline points="9,22 9,12 15,12 15,22" fill="none" stroke="currentColor" strokeWidth="2"/>
    </>
  )
}
function IconBriefcase() {
  return (
    <>
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" fill="none" stroke="currentColor" strokeWidth="2"/>
      <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" fill="none" stroke="currentColor" strokeWidth="2"/>
    </>
  )
}

function ProfileRow({ IconComp, label, value }) {
  return (
    <div className="profile-row">
      <div className="profile-row-icon">
        <svg viewBox="0 0 24 24" width="16" height="16">
          <IconComp />
        </svg>
      </div>
      <div className="profile-row-content">
        <div className="profile-row-label">{label}</div>
        <div className="profile-row-value">{value || '—'}</div>
      </div>
      <div className="profile-row-arrow">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
          <path d="M9 18l6-6-6-6"/>
        </svg>
      </div>
    </div>
  )
}

export default function Profile() {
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
    setTimeout(() => setShowToast(false), 2200)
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

  const handleLogout = () => {
    showMsg('Signed out')
    setTimeout(() => navigate('/'), 1200)
  }

  const initials = user?.fullName
    ? user.fullName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
    : '?'

  const joinDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : 'Recently'

  return (
    <div className="profile-screen page-enter">
      <div className="profile-header">
        <div className="profile-header-top">
          <button
            className="back-btn"
            style={{ color: 'rgba(255,255,255,0.8)' }}
            onClick={() => navigate('/')}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="2.5" width="18" height="18">
              <path d="M19 12H5M5 12l7-7M5 12l7 7"/>
            </svg>
            <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14 }}>Home</span>
          </button>
          <h2>My Profile</h2>
          <button className="profile-header-action" onClick={() => showMsg('Edit coming soon')}>
            Edit
          </button>
        </div>

        <div className="avatar-section">
          <div className="avatar-wrap">
            <div className="avatar-img">
              {user?.avatar
                ? <img src={user.avatar} alt={user.fullName} />
                : initials
              }
            </div>
            <button
              className="avatar-badge"
              onClick={() => fileRef.current?.click()}
              title="Upload photo"
            >
              <svg viewBox="0 0 24 24" fill="white" width="14" height="14">
                <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/>
                <circle cx="12" cy="13" r="4" fill="rgba(255,255,255,0.3)"/>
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
          <h3>{user?.fullName || 'Your Name'}</h3>
          <p>Member since {joinDate}</p>
        </div>
      </div>

      <div className="profile-body">
        <div className="profile-card">
          <div className="profile-card-title">Account details</div>
          <ProfileRow IconComp={IconUser} label="Full name" value={user?.fullName} />
          <ProfileRow IconComp={IconMail} label="Email" value={user?.email} />
          <ProfileRow IconComp={IconPhone} label="Phone" value={user?.phone} />
        </div>

        <div className="profile-card">
          <div className="profile-card-title">Organisation</div>
          <ProfileRow IconComp={IconBuilding} label="Company" value={user?.company} />
          <ProfileRow
            IconComp={IconBriefcase}
            label="Agency type"
            value={user?.agency ? user.agency.charAt(0).toUpperCase() + user.agency.slice(1) : ''}
          />
        </div>

        <div className="profile-card">
          <div className="profile-card-title">Settings</div>
          <div
            className="profile-row"
            style={{ cursor: 'pointer' }}
            onClick={() => showMsg('Notifications coming soon')}
          >
            <div className="profile-row-icon">
              <svg viewBox="0 0 24 24" fill="var(--purple)" width="16" height="16">
                <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/>
              </svg>
            </div>
            <div className="profile-row-content">
              <div className="profile-row-label">Notifications</div>
              <div className="profile-row-value">Manage alerts</div>
            </div>
            <div className="profile-row-arrow">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                <path d="M9 18l6-6-6-6"/>
              </svg>
            </div>
          </div>
          <div
            className="profile-row"
            style={{ cursor: 'pointer' }}
            onClick={() => showMsg('Privacy settings coming soon')}
          >
            <div className="profile-row-icon">
              <svg viewBox="0 0 24 24" fill="var(--purple)" width="16" height="16">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            </div>
            <div className="profile-row-content">
              <div className="profile-row-label">Privacy</div>
              <div className="profile-row-value">Data &amp; security</div>
            </div>
            <div className="profile-row-arrow">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                <path d="M9 18l6-6-6-6"/>
              </svg>
            </div>
          </div>
        </div>

        <div className="logout-btn-wrap">
          <button
            onClick={handleLogout}
            style={{
              width: '100%',
              padding: '15px',
              background: 'white',
              border: '1.5px solid #FEE2E2',
              borderRadius: 'var(--radius-full)',
              color: '#EF4444',
              fontSize: 15,
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'all 0.18s',
              fontFamily: 'var(--font-body)',
            }}
          >
            Sign out
          </button>
        </div>
      </div>

      <div className={`toast${showToast ? ' show' : ''}`}>{toast}</div>
    </div>
  )
}
