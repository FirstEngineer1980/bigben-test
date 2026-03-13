import { useState, useEffect } from 'react'
import './App.css'

const TARGET_DATE = new Date('2025-09-01T00:00:00')

function getTimeLeft() {
  const now = new Date()
  const diff = TARGET_DATE - now
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

function CountdownUnit({ value, label }) {
  return (
    <div className="countdown-unit">
      <div className="countdown-value">{String(value).padStart(2, '0')}</div>
      <div className="countdown-label">{label}</div>
    </div>
  )
}

export default function App() {
  const [time, setTime] = useState(getTimeLeft())
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => setTime(getTimeLeft()), 1000)
    return () => clearInterval(timer)
  }, [])

  function handleSubmit(e) {
    e.preventDefault()
    if (email.trim()) {
      setSubmitted(true)
      setEmail('')
    }
  }

  return (
    <div className="page">
      <div className="bg-ring ring-1" />
      <div className="bg-ring ring-2" />
      <div className="bg-ring ring-3" />

      <div className="content">
        {/* Brand */}
        <div className="brand">
          <div className="logo-mark">
            <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
              <circle cx="28" cy="28" r="26" stroke="#C9A84C" strokeWidth="1.5" />
              <path
                d="M20 17h8c3.3 0 6 2.7 6 6s-2.7 6-6 6h-8V17zM20 29h9c3.9 0 7 3.1 7 7s-3.1 7-7 7h-9V29z"
                fill="#C9A84C"
              />
            </svg>
          </div>
          <div className="brand-text">
            <span className="brand-name">Big Ben Medical</span>
            <span className="brand-tagline">Excellence in Healthcare</span>
          </div>
        </div>

        <div className="gold-divider" />

        <h1 className="headline">
          Something Exceptional<br />
          <span className="headline-accent">Is Coming</span>
        </h1>

        <p className="subheading">
          We are crafting a world-class medical experience.<br />
          Our new platform launches soon — stay ahead with early access.
        </p>

        {/* Countdown */}
        <div className="countdown">
          <CountdownUnit value={time.days} label="Days" />
          <div className="countdown-sep">:</div>
          <CountdownUnit value={time.hours} label="Hours" />
          <div className="countdown-sep">:</div>
          <CountdownUnit value={time.minutes} label="Minutes" />
          <div className="countdown-sep">:</div>
          <CountdownUnit value={time.seconds} label="Seconds" />
        </div>

        {/* Email notify */}
        <div className="notify-section">
          {submitted ? (
            <div className="success-message">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="9" stroke="#C9A84C" strokeWidth="1.5" />
                <path d="M6 10l3 3 5-5" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Thank you — we will notify you when we launch.
            </div>
          ) : (
            <form className="notify-form" onSubmit={handleSubmit}>
              <input
                type="email"
                className="notify-input"
                placeholder="Enter your email address"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="notify-btn">Notify Me</button>
            </form>
          )}
        </div>

        {/* Feature cards */}
        <div className="features">
          {[
            { icon: '🏥', title: 'Advanced Care', desc: 'State-of-the-art medical facilities and specialists' },
            { icon: '🔬', title: 'Research-Driven', desc: 'Evidence-based treatments and continuous innovation' },
            { icon: '🤝', title: 'Patient First', desc: 'Compassionate, personalised care at every step' },
          ].map(f => (
            <div key={f.title} className="feature-card">
              <span className="feature-icon">{f.icon}</span>
              <span className="feature-title">{f.title}</span>
              <span className="feature-desc">{f.desc}</span>
            </div>
          ))}
        </div>

        {/* Footer */}
        <footer className="footer">
          <div className="gold-divider" />
          <p>© 2025 Big Ben Medical. All rights reserved.</p>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <span>·</span>
            <a href="#">Terms of Service</a>
            <span>·</span>
            <a href="#">Contact Us</a>
          </div>
        </footer>
      </div>
    </div>
  )
}
