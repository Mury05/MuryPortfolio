import React from 'react'
import { motion } from 'framer-motion'
import { PROFILE } from '../../data/portfolioData'
import { OrbitalCanvas } from './OrbitalCanvas'

export function HeroSection({ lang, theme, copy }) {
  const { hero } = copy

  const telemetry =
    lang === 'fr'
      ? [
          { num: '1re', accent: '/ 70', desc: 'Major de promotion UAC-ENEAM (15,65/20)' },
          { num: '1er', accent: ' Prix', desc: 'Hackathon « Fantasma » · Impact Web 2025' },
          { num: '03', accent: ' Certifs', desc: 'IBM DevOps · ASIN Sécurité Web · Anglais C1' },
          { num: 'Full', accent: '-Stack', desc: 'Développeur Junior chez Vipp Digital Services' },
        ]
      : [
          { num: '1st', accent: '/ 70', desc: 'UAC-ENEAM Valedictorian (15.65/20 GPA)' },
          { num: '1st', accent: ' Prize', desc: '“Fantasma” Hackathon · Impact Web 2025' },
          { num: '03', accent: ' Certs', desc: 'IBM DevOps · ASIN Web Security · English C1' },
          { num: 'Full', accent: '-Stack', desc: 'Junior Developer at Vipp Digital Services' },
        ]

  return (
    <section id="top" className="hero-stage">
      <div className="hero-aurora" aria-hidden="true" />

      <div className="container-wide" style={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
        <motion.div
          className="hero-hud-top"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="live-beacon">
            <span className="beacon-dot" aria-hidden="true" />
            <span>{hero.availability}</span>
          </div>

          <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
            COTONOU · ABOMEY-CALAVI, BÉNIN · 6.37°N 2.39°E ({PROFILE.timezone})
          </div>
        </motion.div>

        <div className="hero-centerpiece">
          <div className="hero-editorial-type">
            <motion.div
              className="hero-kicker-tag mono"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <span>●</span>
              <span>
                {lang === 'fr'
                  ? 'Ingénierie Full-Stack · DevOps · Sécurité Applicative'
                  : 'Full-Stack Engineering · DevOps · Application Security'}
              </span>
            </motion.div>

            <motion.h1
              className="hero-display-name display-font"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            >
              <span>MURIELLE</span>
              <span className="line-2">Bokossa.</span>
            </motion.h1>

            <motion.p
              className="hero-manifesto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
            >
              {lang === 'fr' ? (
                <>
                  Je conçois des <strong>applications web &amp; mobiles</strong>, des{' '}
                  <strong>outils métier internes</strong> et des{' '}
                  <strong>pipelines CI/CD sécurisés</strong> — où la rigueur analytique rencontre
                  l’exécution logicielle.
                </>
              ) : (
                <>
                  I engineer <strong>web &amp; mobile applications</strong>,{' '}
                  <strong>internal business systems</strong>, and{' '}
                  <strong>secure CI/CD workflows</strong> — bridging analytical rigor with tactile
                  software craft.
                </>
              )}
            </motion.p>

            <motion.div
              className="hero-cta-cluster"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34 }}
            >
              <a href="#projects" className="btn-magnetic">
                <span>{hero.ctaProjects}</span>
                <i className="fa-solid fa-arrow-down" aria-hidden="true" />
              </a>

              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="btn-outline-pill">
                <i className="fa-brands fa-github" aria-hidden="true" />
                <span>{PROFILE.githubHandle}</span>
              </a>

              <a href="#contact" className="btn-outline-pill">
                <span>{hero.ctaContact}</span>
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <OrbitalCanvas lang={lang} theme={theme} />
          </motion.div>
        </div>

        <motion.div
          className="hero-telemetry-bar"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.42 }}
        >
          {telemetry.map((item, idx) => (
            <div key={idx} className="telemetry-stat">
              <span className="stat-num">
                {item.num}
                <em>{item.accent}</em>
              </span>
              <span className="stat-desc">{item.desc}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
