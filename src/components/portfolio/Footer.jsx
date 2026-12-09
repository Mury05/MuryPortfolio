import React from 'react'
import { PROFILE } from '../../data/portfolioData'

export function Footer({ copy }) {
  const year = new Date().getFullYear()

  return (
    <footer className="footer-minimal">
      <div
        className="container-wide"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
        }}
      >
        <div>
          © {year} {PROFILE.fullName} — {copy.footer.rights}
        </div>

        <div style={{ display: 'flex', gap: '1.35rem', alignItems: 'center' }}>
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href="https://iw3-event-manager.vercel.app/" target="_blank" rel="noopener noreferrer">
            IW3 Event Manager
          </a>
          <a href="#top" className="mono" style={{ color: 'var(--accent)' }}>
            ↑ {copy.footer.backToTop}
          </a>
        </div>
      </div>
    </footer>
  )
}
