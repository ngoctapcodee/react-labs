import { useState } from 'react'
import avatarImg from './assets/avatar.svg'
import './App.css'

const PROFILE = {
  name: 'Ngoc Tap Code',
  title: 'REACTJS DEVELOPER',
  phone: '+84 912 345 678',
  email: 'ngoctapcodee@example.com',
}

export default function App() {
  const [copiedField, setCopiedField] = useState('')

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedField(label)
      setTimeout(() => setCopiedField(''), 1800)
    } catch {
      setCopiedField('')
    }
  }

  return (
    <main className="card-page">
      <section className="business-card" aria-label="Personal business card">
        <div className="avatar-ring">
          <img src={avatarImg} alt={PROFILE.name} className="avatar-image" />
        </div>

        <h1 className="profile-name">{PROFILE.name}</h1>
        <p className="profile-title">{PROFILE.title}</p>

        <hr className="divider" />

        <div className="contact-list">
          <div className="contact-card">
            <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="contact-link">
              <span className="contact-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
                </svg>
              </span>
              <span className="contact-text">{PROFILE.phone}</span>
            </a>
            <button
              type="button"
              className="copy-btn"
              onClick={() => handleCopy('phone', PROFILE.phone)}
              aria-label="Copy phone number"
            >
              {copiedField === 'phone' ? 'Copied' : 'Copy'}
            </button>
          </div>

          <div className="contact-card">
            <a href={`mailto:${PROFILE.email}`} className="contact-link">
              <span className="contact-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
              </span>
              <span className="contact-text">{PROFILE.email}</span>
            </a>
            <button
              type="button"
              className="copy-btn"
              onClick={() => handleCopy('email', PROFILE.email)}
              aria-label="Copy email address"
            >
              {copiedField === 'email' ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}
