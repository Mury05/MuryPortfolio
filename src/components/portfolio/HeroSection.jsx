import React, { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { PROFILE } from '../../data/portfolioData'

const PIPELINE_STAGES = ['Build', 'OWASP Scan', 'Test', 'Deploy']

export function HeroSection({ lang, copy }) {
  const { hero } = copy
  const [activeStage, setActiveStage] = useState(0)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateX = useSpring(useTransform(mouseY, [-180, 180], [6, -6]), { stiffness: 180, damping: 24 })
  const rotateY = useSpring(useTransform(mouseX, [-180, 180], [-6, 6]), { stiffness: 180, damping: 24 })

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % PIPELINE_STAGES.length)
    }, 1800)
    return () => clearInterval(interval)
  }, [])

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set(e.clientX - (rect.left + rect.width / 2))
    mouseY.set(e.clientY - (rect.top + rect.height / 2))
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  const marqueeItems =
    lang === 'fr'
      ? [
          'Full-Stack Engineering',
          'DevOps & CI/CD',
          'Sécurité Web OWASP',
          'Major UAC-ENEAM (1re/70)',
          '1er Prix Hackathon Fantasma',
          'Analyse de Données',
        ]
      : [
          'Full-Stack Engineering',
          'DevOps & CI/CD',
          'OWASP Web Security',
          'UAC-ENEAM Valedictorian (1st/70)',
          '1st Prize Fantasma Hackathon',
          'Data Analysis',
        ]

  return (
    <>
      <section id="top" className="hero-section">
        <div className="container-shell hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-top-meta">
              <div className="availability-pill">
                <span className="status-dot" aria-hidden="true" />
                <span>{hero.availability}</span>
              </div>
              <span className="hero-coords mono">
                6.3703° N, 2.3912° E · {PROFILE.timezone}
              </span>
            </div>

            <h1 className="hero-monumental display-font">
              MURIELLE <br />
              <span className="hero-serif-accent">Bokossa</span>
            </h1>

            <p
              className="mono"
              style={{
                fontSize: '0.88rem',
                color: 'var(--accent)',
                fontWeight: 600,
                marginBottom: '1.1rem',
              }}
            >
              {hero.eyebrow}
            </p>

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
          </motion.div>

          <motion.aside
            className="hero-artifact-wrap"
            aria-label={hero.proofTitle}
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <motion.div className="hero-artifact-card" style={{ rotateX, rotateY }}>
              <div className="artifact-topbar mono">
                <div className="window-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span>mury05 · systems-profile</span>
              </div>

              <div className="portrait-frame">
                {PROFILE.portraitUrl ? (
                  <img
                    src={PROFILE.portraitUrl}
                    alt={PROFILE.fullName}
                    className="portrait-avatar"
                    width="66"
                    height="66"
                  />
                ) : (
                  <div className="portrait-monogram mono" aria-hidden="true">
                    {PROFILE.monogram}
                  </div>
                )}
                <div className="portrait-meta">
                  <h2>{PROFILE.fullName}</h2>
                  <p>{PROFILE.location[lang]}</p>
                </div>
              </div>

              <div className="pipeline-strip">
                <div className="pipeline-header mono">
                  <span>CI/CD · Delivery Flow</span>
                  <span style={{ color: 'var(--emerald)' }}>● healthy</span>
                </div>
                <div className="pipeline-steps">
                  {PIPELINE_STAGES.map((stage, idx) => (
                    <div
                      key={stage}
                      className={`pipeline-node mono ${idx === activeStage ? 'active' : ''}`}
                    >
                      {stage}
                    </div>
                  ))}
                </div>
              </div>

              <div className="proof-bento">
                {hero.proofItems.map((item) => (
                  <div key={item.label} className="proof-tile">
                    <span className="proof-label mono">{item.label}</span>
                    <span className="proof-value">{item.value}</span>
                  </div>
                ))}
              </div>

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

                <a
                  href="https://iw3-event-manager.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="chip-link"
                >
                  <i className="fa-solid fa-trophy" aria-hidden="true" />
                  <span>IW3 Demo</span>
                </a>
              </div>
            </motion.div>
          </motion.aside>
        </div>
      </section>

      <div className="marquee-band" aria-hidden="true">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((text, idx) => (
            <span key={idx} className="marquee-item mono">
              <span className="marquee-dot" />
              <span>{text}</span>
            </span>
          ))}
        </div>
      </div>
    </>
  )
}
