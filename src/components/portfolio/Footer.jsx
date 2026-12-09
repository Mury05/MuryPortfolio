import React from 'react'
import { PROFILE } from '../../data/portfolioData'

export function Footer({ copy }) {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container-shell footer-inner">
        <div>
          © {year} {PROFILE.fullName} — {copy.footer.rights}
        </div>

        <div className="mono" style={{ fontSize: '0.78rem' }}>
          {copy.footer.builtWith}
        </div>

        <div className="footer-links">
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={`mailto:${PROFILE.email}`}>Email</a>
          <a href="#top">{copy.footer.backToTop} ↑</a>
        </div>
      </div>
    </footer>
  )
}
