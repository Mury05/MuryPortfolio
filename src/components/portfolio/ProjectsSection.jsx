import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ProjectModal } from './ProjectModal'

const QR_PATTERN = [1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1]

function Iw3InteractiveMockup({ lang }) {
  const [tab, setTab] = useState('ticketing')

  const tabs =
    lang === 'fr'
      ? [
          { id: 'promotion', label: '1. Promotion & Inscription' },
          { id: 'ticketing', label: '2. Billetterie & Paiements' },
          { id: 'checkin', label: '3. Check-in QR Code' },
        ]
      : [
          { id: 'promotion', label: '1. Promotion & Registration' },
          { id: 'ticketing', label: '2. Ticketing & Payments' },
          { id: 'checkin', label: '3. QR Code Check-in' },
        ]

  return (
    <div className="device-mockup">
      <div className="mockup-chrome">
        <div className="window-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="mockup-url mono">https://iw3-event-manager.vercel.app</span>
        <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--emerald)' }}>
          LIVE
        </span>
      </div>

      <div className="mockup-tabs" role="tablist" aria-label="IW3 Event Manager preview">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`mockup-tab-btn ${tab === t.id ? 'active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mockup-viewport">
        {tab === 'promotion' && (
          <div>
            <span className="project-badge" style={{ marginBottom: '0.6rem' }}>
              {lang === 'fr' ? 'Vitrine Événement' : 'Event Showcase'}
            </span>
            <h4 style={{ margin: '0 0 0.4rem', fontSize: '1.05rem' }}>
              {lang === 'fr'
                ? 'Page de présentation & formulaire d’inscription'
                : 'Event landing page & registration flow'}
            </h4>
            <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              {lang === 'fr'
                ? 'Interface front-end dédiée à la découverte de l’événement, au programme et à l’inscription rapide des participants.'
                : 'Front-end interface designed for event discovery, schedule presentation, and seamless attendee registration.'}
            </p>
          </div>
        )}

        {tab === 'ticketing' && (
          <div>
            <span className="project-badge" style={{ marginBottom: '0.6rem' }}>
              {lang === 'fr' ? 'Billetterie & Suivi' : 'Ticketing & Payments'}
            </span>
            <h4 style={{ margin: '0 0 0.4rem', fontSize: '1.05rem' }}>
              {lang === 'fr'
                ? 'Gestion des billets et validation des paiements'
                : 'Digital ticket issuance & payment tracking'}
            </h4>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '0.65rem',
                marginTop: '0.75rem',
              }}
            >
              <div className="proof-tile">
                <span className="proof-label mono">PASS</span>
                <span className="proof-value">
                  {lang === 'fr' ? 'Billet généré + ID unique' : 'Unique Ticket ID'}
                </span>
              </div>
              <div className="proof-tile">
                <span className="proof-label mono">STATUS</span>
                <span className="proof-value" style={{ color: 'var(--emerald)' }}>
                  {lang === 'fr' ? 'Paiement vérifié' : 'Payment Verified'}
                </span>
              </div>
            </div>
          </div>
        )}

        {tab === 'checkin' && (
          <div className="qr-scanner-box">
            <div className="qr-frame" aria-hidden="true">
              {QR_PATTERN.map((cell, idx) => (
                <div key={idx} className={`qr-cell ${cell === 0 ? 'empty' : ''}`} />
              ))}
              <div className="qr-beam" />
            </div>
            <div>
              <span className="project-badge" style={{ marginBottom: '0.45rem' }}>
                QR Check-in
              </span>
              <h4 style={{ margin: '0 0 0.3rem', fontSize: '0.98rem' }}>
                {lang === 'fr'
                  ? 'Contrôle d’entrée instantané'
                  : 'Instant on-site check-in'}
              </h4>
              <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                {lang === 'fr'
                  ? 'Validation du billet par scan QR Code pour fluidifier l’accueil le jour de l’événement.'
                  : 'Real-time QR Code ticket verification to streamline event day entry.'}
              </p>
            </div>
          </div>
        )}

        <div
          className="mono"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.72rem',
            color: 'var(--text-muted)',
            borderTop: '1px solid var(--border-subtle)',
            paddingTop: '0.65rem',
          }}
        >
          <span>Impact Web · Hackathon Fantasma</span>
          <span style={{ color: 'var(--accent)' }}>1st Prize</span>
        </div>
      </div>
    </div>
  )
}

function ProjectVisualPreview({ projectId, lang }) {
  if (projectId === 'sales-performance-tracker') {
    return (
      <div className="mini-ui-preview">
        <div
          className="mono"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.72rem',
            color: 'var(--text-muted)',
            marginBottom: '0.75rem',
          }}
        >
          <span>analytics://sales-tracker</span>
          <span style={{ color: 'var(--emerald)' }}>INTERNAL APP</span>
        </div>
        <svg viewBox="0 0 320 72" width="100%" height="64" aria-hidden="true">
          <polyline
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.5"
            points="4,58 52,44 98,49 148,28 202,34 256,16 314,10"
          />
          <polyline
            fill="none"
            stroke="var(--emerald)"
            strokeWidth="1.8"
            strokeDasharray="4 4"
            points="4,64 78,55 152,46 232,36 314,24"
          />
        </svg>
      </div>
    )
  }

  if (projectId === 'script-automation-tool') {
    return (
      <div className="mini-ui-preview">
        <div className="terminal-lines mono">
          <span className="cmd-accent">$ gh workflow run internal-scripts.yml</span>
          <span className="cmd-ok">✓ [ci] lint & security checks passed</span>
          <span className="cmd-ok">✓ [core] optimized batch execution</span>
          <span>→ {lang === 'fr' ? 'Workflow automatisé prêt' : 'Automated workflow ready'}</span>
        </div>
      </div>
    )
  }

  return (
    <div className="mini-ui-preview">
      <div className="terminal-lines mono">
        <span className="cmd-accent">
          [{projectId === 'innovation-competition-platform' ? 'WEB + DB' : 'INTERNAL SYSTEM'}]
        </span>
        <span>
          {lang === 'fr'
            ? 'Front-end ↔ API ↔ Base de données relationnelle'
            : 'Front-end ↔ API ↔ Relational Database'}
        </span>
      </div>
    </div>
  )
}

export function ProjectsSection({ lang, copy }) {
  const { projects } = copy
  const [selectedProject, setSelectedProject] = useState(null)

  const featuredProject = projects.items.find((item) => item.featured)
  const secondaryProjects = projects.items.filter((item) => !item.featured)

  return (
    <section id="projects" className="section-block">
      <div className="container-shell">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <div className="section-kicker mono">
            <span className="section-kicker-num">{projects.sectionIndex}</span>
            <span>{projects.sectionTitle}</span>
          </div>
          <h2 className="section-lead">{projects.lead}</h2>
        </motion.div>

        <div className="project-showcase-stack">
          {featuredProject && (
            <motion.article
              className="showcase-hero"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
            >
              <div>
                <span className="project-badge">
                  <i className="fa-solid fa-trophy" aria-hidden="true" />
                  <span>{projects.featuredBadge}</span>
                </span>

                <h3 className="project-title">{featuredProject.title}</h3>
                <p className="project-subtitle mono">{featuredProject.subtitle}</p>
                <p className="project-summary">{featuredProject.summary}</p>

                <ul className="tech-tag-list">
                  {featuredProject.stack.map((tech) => (
                    <li key={tech} className="tech-tag mono">
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="project-actions">
                  <button
                    type="button"
                    className="btn-primary-custom"
                    onClick={() => setSelectedProject(featuredProject)}
                  >
                    <span>{projects.viewCaseStudy}</span>
                    <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </button>

                  {featuredProject.liveUrl && (
                    <a
                      href={featuredProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary-custom"
                    >
                      <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
                      <span>{projects.liveDemo}</span>
                    </a>
                  )}
                </div>
              </div>

              <Iw3InteractiveMockup lang={lang} />
            </motion.article>
          )}

          <div className="showcase-asymmetric">
            {secondaryProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                className="visual-project-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <div>
                  <span className="project-badge project-badge-neutral">{project.badge}</span>
                  <h3>{project.title}</h3>
                  <p className="project-subtitle mono">{project.subtitle}</p>
                  <p className="project-summary">{project.summary}</p>
                </div>

                <ProjectVisualPreview projectId={project.id} lang={lang} />

                <div>
                  <ul className="tech-tag-list" style={{ marginBottom: '1.1rem' }}>
                    {project.stack.map((tech) => (
                      <li key={tech} className="tech-tag mono">
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    className="btn-secondary-custom"
                    style={{ width: '100%', justifyContent: 'center' }}
                    onClick={() => setSelectedProject(project)}
                  >
                    <span>{projects.viewCaseStudy}</span>
                    <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        copy={copy}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
