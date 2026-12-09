import React from 'react'
import { PROFILE } from '../../data/portfolioData'

export function HeroSection({ lang, copy }) {
  const { hero } = copy

  return (
    <section id="top" className="hero-section">
      <div className="container-shell hero-grid">
        <div>
          <div className="availability-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{hero.availability}</span>
          </div>

          <p className="hero-eyebrow mono">{hero.eyebrow}</p>

          <h1 className="hero-title">
            {hero.headlineLead}{' '}
            <span className="hero-accent">{hero.headlineAccent}</span>
          </h1>

          <p className="hero-subheadline">{hero.subheadline}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn-primary-custom">
              <span>{hero.ctaProjects}</span>
              <i className="fa-solid fa-arrow-down" aria-hidden="true" />
            </a>

            <a href="#contact" className="btn-secondary-custom">
              <span>{hero.ctaContact}</span>
            </a>

            {PROFILE.cvUrl ? (
              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-custom"
              >
                <i className="fa-solid fa-file-arrow-down" aria-hidden="true" />
                <span>{hero.ctaCvReady}</span>
              </a>
            ) : (
              <a
                href={`mailto:${PROFILE.email}?subject=${encodeURIComponent('Demande de CV - Murielle Bokossa')}`}
                className="btn-ghost-custom"
              >
                <i className="fa-regular fa-file-lines" aria-hidden="true" />
                <span>{hero.ctaCvRequest}</span>
              </a>
            )}
          </div>
        </div>

        <aside className="hero-proof-card" aria-label={hero.proofTitle}>
          <div className="portrait-frame">
            {PROFILE.portraitUrl ? (
              <img
                src={PROFILE.portraitUrl}
                alt={PROFILE.fullName}
                className="portrait-avatar"
                width="68"
                height="68"
              />
            ) : (
              <div className="portrait-monogram mono" aria-hidden="true">
                {PROFILE.monogram}
              </div>
            )}
            <div className="portrait-meta">
              <h2>{PROFILE.fullName}</h2>
              <p>{PROFILE.location[lang]}</p>
              {!PROFILE.portraitUrl && (
                <p className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  {hero.portraitSlotHint}
                </p>
              )}
            </div>
          </div>

          <ul className="proof-list">
            {hero.proofItems.map((item) => (
              <li key={item.label} className="proof-item">
                <span className="proof-label mono">{item.label}</span>
                <span className="proof-value">{item.value}</span>
              </li>
            ))}
          </ul>

          <div className="proof-links">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="chip-link"
            >
              <i className="fa-brands fa-github" aria-hidden="true" />
              <span>{PROFILE.githubHandle}</span>
            </a>

            <a href={`mailto:${PROFILE.email}`} className="chip-link">
              <i className="fa-solid fa-envelope" aria-hidden="true" />
              <span>Email</span>
            </a>

            {PROFILE.linkedin && (
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="chip-link"
              >
                <i className="fa-brands fa-linkedin" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            )}
          </div>
        </aside>
      </div>
    </section>
  )
}
