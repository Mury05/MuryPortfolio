import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ProjectModal } from './ProjectModal'

const QR_BITS = [
  1, 1, 1, 0, 1,
  1, 0, 1, 1, 0,
  1, 1, 1, 0, 1,
  0, 1, 0, 1, 1,
  1, 0, 1, 1, 1,
]

function Iw3DualDeviceStage({ lang }) {
  const [checkedIn, setCheckedIn] = useState(false)
  const [screen, setScreen] = useState('overview')

  return (
    <div className="dual-device-stage">
      <div className="desktop-window">
        <div className="win-bar">
          <div className="win-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="win-url mono">https://iw3-event-manager.vercel.app</span>
          <div style={{ display: 'flex', gap: '0.35rem' }}>
            <button
              type="button"
              className={`seg-btn ${screen === 'overview' ? 'active' : ''}`}
              onClick={() => setScreen('overview')}
            >
              {lang === 'fr' ? 'Billetterie' : 'Ticketing'}
            </button>
            <button
              type="button"
              className={`seg-btn ${screen === 'promo' ? 'active' : ''}`}
              onClick={() => setScreen('promo')}
            >
              {lang === 'fr' ? 'Promotion' : 'Promotion'}
            </button>
          </div>
        </div>

        <div className="iw3-desktop-body">
          <div className="iw3-banner">
            <div>
              <span className="mono" style={{ fontSize: '0.68rem', color: '#2dd4bf', textTransform: 'uppercase' }}>
                Impact Web · Hackathon Fantasma 2025
              </span>
              <h4 className="display-font" style={{ margin: '0.2rem 0 0', fontSize: '1.15rem' }}>
                IW3 Event Manager
              </h4>
              <span style={{ fontSize: '0.78rem', color: '#a8b0bf' }}>
                {screen === 'overview'
                  ? lang === 'fr'
                    ? 'Inscription en ligne · Billetterie · Suivi des paiements'
                    : 'Online Registration · Ticketing · Payment Tracking'
                  : lang === 'fr'
                  ? 'Vitrine publique d’événement & parcours participant'
                  : 'Public event showcase & attendee registration flow'}
              </span>
            </div>
            <span
              className="mono"
              style={{
                fontSize: '0.72rem',
                padding: '0.3rem 0.65rem',
                borderRadius: '999px',
                background: 'rgba(255, 107, 74, 0.18)',
                color: '#ff8568',
                fontWeight: 700,
              }}
            >
              🏆 1er Prix
            </span>
          </div>

          <div className="iw3-ledger">
            <div className="ledger-card">
              <span className="mono" style={{ fontSize: '0.68rem', color: '#8b95a7', display: 'block' }}>
                {lang === 'fr' ? 'MODULE PAIEMENTS' : 'PAYMENT MODULE'}
              </span>
              <strong style={{ fontSize: '0.88rem', display: 'block', marginTop: '0.2rem' }}>
                {lang === 'fr' ? 'Billet & statut synchronisés' : 'Synced Ticket & Payment'}
              </strong>
              <span style={{ fontSize: '0.75rem', color: '#2dd4bf' }}>
                ● {lang === 'fr' ? 'Pass QR généré' : 'QR Pass Issued'}
              </span>
            </div>

            <div
              className="ledger-card"
              style={{
                borderColor: checkedIn ? 'rgba(45, 212, 191, 0.5)' : 'rgba(255,255,255,0.08)',
                transition: 'border-color 0.25s ease',
              }}
            >
              <span className="mono" style={{ fontSize: '0.68rem', color: '#8b95a7', display: 'block' }}>
                {lang === 'fr' ? 'CONTRÔLE D’ENTRÉE' : 'ENTRY CHECK-IN'}
              </span>
              <strong style={{ fontSize: '0.88rem', display: 'block', marginTop: '0.2rem' }}>
                Pass #IW3-FANTASMA
              </strong>
              <span
                className="mono"
                style={{
                  fontSize: '0.74rem',
                  color: checkedIn ? '#2dd4bf' : '#f4b942',
                  fontWeight: 600,
                }}
              >
                {checkedIn
                  ? lang === 'fr'
                    ? '✓ Check-in validé à l’entrée'
                    : '✓ Check-in verified on site'
                  : lang === 'fr'
                  ? '⏳ En attente du scan QR…'
                  : '⏳ Awaiting QR scan…'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping Mobile Scanner Mockup */}
      <motion.div
        className="floating-phone"
        whileHover={{ y: -4 }}
        transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      >
        <div
          className="mono"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.68rem',
            color: '#9ba3b4',
          }}
        >
          <span>QR CHECK-IN</span>
          <span style={{ color: '#2dd4bf' }}>MOBILE</span>
        </div>

        <div className="qr-interactive-grid" aria-hidden="true">
          {QR_BITS.map((b, i) => (
            <div key={i} className={`qr-bit ${b === 0 ? 'off' : ''}`} />
          ))}
          <div className="qr-laser" />
        </div>

        <button
          type="button"
          onClick={() => setCheckedIn((prev) => !prev)}
          style={{
            width: '100%',
            padding: '0.52rem 0.75rem',
            borderRadius: '10px',
            border: 'none',
            background: checkedIn ? '#0d9488' : '#ff6b4a',
            color: '#fff',
            fontWeight: 700,
            fontSize: '0.76rem',
            cursor: 'pointer',
          }}
        >
          {checkedIn
            ? lang === 'fr'
              ? '✓ Billet scanné (Réinitialiser)'
              : '✓ Ticket scanned (Reset)'
            : lang === 'fr'
            ? '⚡ Tester le scan QR Code'
            : '⚡ Simulate QR Check-in'}
        </button>
      </motion.div>
    </div>
  )
}

function SalesAnalyticsWidget({ lang }) {
  const [quarter, setQuarter] = useState('q3')

  const curves = {
    q1: '8,82 65,68 125,70 185,52 245,46 310,32',
    q2: '8,78 65,60 125,54 185,48 245,30 310,22',
    q3: '8,84 65,66 125,50 185,32 245,26 310,12',
  }

  return (
    <div className="dark-widget-stage">
      <div className="widget-toolbar">
        <span className="mono" style={{ fontSize: '0.72rem', color: '#9ba3b4' }}>
          vipp://sales-performance-ui
        </span>
        <div style={{ display: 'flex', gap: '0.35rem' }}>
          {['q1', 'q2', 'q3'].map((q, idx) => (
            <button
              key={q}
              type="button"
              className={`seg-btn mono ${quarter === q ? 'active' : ''}`}
              onClick={() => setQuarter(q)}
            >
              {lang === 'fr' ? `Vue 0${idx + 1}` : `View 0${idx + 1}`}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 320 100" width="100%" height="105" aria-hidden="true">
        <defs>
          <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff6b4a" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#ff6b4a" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1="0" y1="25" x2="320" y2="25" stroke="rgba(255,255,255,0.06)" />
        <line x1="0" y1="55" x2="320" y2="55" stroke="rgba(255,255,255,0.06)" />
        <line x1="0" y1="85" x2="320" y2="85" stroke="rgba(255,255,255,0.06)" />
        <polygon points={`8,96 ${curves[quarter]} 310,96`} fill="url(#salesGrad)" />
        <polyline
          fill="none"
          stroke="#ff6b4a"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={curves[quarter]}
        />
      </svg>

      <div
        className="mono"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '0.7rem',
          color: '#8b95a7',
          marginTop: '0.6rem',
        }}
      >
        <span>
          {lang === 'fr'
            ? 'Reconstitution fonctionnelle (données internes confidentielles)'
            : 'Functional UI preview (internal metrics confidential)'}
        </span>
        <span style={{ color: '#2dd4bf' }}>OWASP Secured</span>
      </div>
    </div>
  )
}

function CicdAutomationWidget({ lang }) {
  const [step, setStep] = useState(4) // 0..3 running, 4 complete
  const [running, setRunning] = useState(false)

  const stages =
    lang === 'fr'
      ? ['1. Trigger', '2. Optim. Algo', '3. Audit Sécu', '4. Batch OK']
      : ['1. Trigger', '2. Algo Optim', '3. Sec Check', '4. Batch OK']

  const runSimulation = () => {
    if (running) return
    setRunning(true)
    setStep(0)
    setTimeout(() => setStep(1), 420)
    setTimeout(() => setStep(2), 860)
    setTimeout(() => setStep(3), 1280)
    setTimeout(() => {
      setStep(4)
      setRunning(false)
    }, 1700)
  }

  return (
    <div className="dark-widget-stage">
      <div className="widget-toolbar">
        <span className="mono" style={{ fontSize: '0.72rem', color: '#9ba3b4' }}>
          .github/workflows/internal-automation.yml
        </span>
        <button type="button" className="seg-btn active mono" onClick={runSimulation}>
          {running
            ? lang === 'fr'
              ? 'Exécution…'
              : 'Running…'
            : lang === 'fr'
            ? '▶ Exécuter le pipeline'
            : '▶ Run CI/CD Pipeline'}
        </button>
      </div>

      <div className="dag-nodes">
        {stages.map((label, idx) => {
          const isDone = step > idx
          const isRunning = step === idx
          return (
            <div
              key={label}
              className={`dag-step mono ${isDone ? 'done' : isRunning ? 'running' : ''}`}
            >
              {isDone ? '✓ ' : isRunning ? '● ' : '○ '}
              {label}
            </div>
          )
        })}
      </div>

      <div
        className="mono"
        style={{
          background: '#080a0f',
          padding: '0.75rem 0.9rem',
          borderRadius: '10px',
          fontSize: '0.73rem',
          color: '#a8b0bf',
          lineHeight: 1.6,
        }}
      >
        <div style={{ color: '#ff8568' }}>$ gh workflow run script-automation</div>
        {step >= 1 && <div>→ {lang === 'fr' ? 'Scripts internes chargés & optimisés' : 'Internal scripts loaded & optimized'}</div>}
        {step >= 3 && <div style={{ color: '#2dd4bf' }}>✓ {lang === 'fr' ? 'Pipeline GitHub Actions validé sans erreur' : 'GitHub Actions pipeline completed cleanly'}</div>}
      </div>
    </div>
  )
}

export function ProjectsSection({ lang, copy }) {
  const { projects } = copy
  const [selectedProject, setSelectedProject] = useState(null)

  const iw3 = projects.items.find((p) => p.id === 'iw3-event-manager')
  const sales = projects.items.find((p) => p.id === 'sales-performance-tracker')
  const automation = projects.items.find((p) => p.id === 'script-automation-tool')
  const innovation = projects.items.find((p) => p.id === 'innovation-competition-platform')
  const interns = projects.items.find((p) => p.id === 'intern-management-platform')

  return (
    <section id="projects" className="studio-chapter">
      <div className="container-wide">
        <motion.div
          className="chapter-heading-row"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <div>
            <span className="chapter-eyebrow mono">
              <span>01 //</span>
              <span>{projects.sectionTitle}</span>
            </span>
            <h2 className="chapter-giant-title display-font">
              {lang === 'fr' ? (
                <>
                  Réalisations &amp;{' '}
                  <span className="serif-italic" style={{ fontWeight: 400, color: 'var(--accent-studio)' }}>
                    études de cas.
                  </span>
                </>
              ) : (
                <>
                  Selected works &amp;{' '}
                  <span className="serif-italic" style={{ fontWeight: 400, color: 'var(--accent-studio)' }}>
                    case studies.
                  </span>
                </>
              )}
            </h2>
          </div>
          <p className="chapter-sub">{projects.lead}</p>
        </motion.div>

        {/* 1. FLAGSHIP DUAL-DEVICE INSTALLATION: IW3 EVENT MANAGER */}
        {iw3 && (
          <motion.article
            className="flagship-installation"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flagship-top">
              <div>
                <span className="award-ribbon mono">
                  <i className="fa-solid fa-trophy" aria-hidden="true" />
                  <span>{iw3.badge} · Impact Web 2025</span>
                </span>

                <h3 className="installation-title display-font">{iw3.title}</h3>
                <p className="installation-meta mono">{iw3.subtitle}</p>

                <div className="narrative-blocks">
                  <div className="narrative-item">
                    <strong className="mono">{projects.modal.problem}</strong>
                    <p>{iw3.problem}</p>
                  </div>
                  <div className="narrative-item">
                    <strong className="mono">{projects.modal.role}</strong>
                    <p>{iw3.role}</p>
                  </div>
                </div>

                <ul className="studio-tag-list" style={{ marginBottom: '1.5rem' }}>
                  {iw3.stack.map((t) => (
                    <li key={t} className="studio-tag mono">
                      {t}
                    </li>
                  ))}
                </ul>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  {iw3.liveUrl && (
                    <a
                      href={iw3.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-magnetic"
                    >
                      <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
                      <span>{projects.liveDemo}</span>
                    </a>
                  )}
                  <button
                    type="button"
                    className="btn-magnetic"
                    style={{ background: 'var(--studio-text)', color: 'var(--studio-card)' }}
                    onClick={() => setSelectedProject(iw3)}
                  >
                    <span>{projects.viewCaseStudy}</span>
                  </button>
                </div>
              </div>

              <Iw3DualDeviceStage lang={lang} />
            </div>
          </motion.article>
        )}

        {/* 2. STAGE ROW: SALES PERFORMANCE TRACKER */}
        {sales && (
          <motion.article
            className="project-stage-row"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <SalesAnalyticsWidget lang={lang} />

            <div>
              <span className="award-ribbon mono">{sales.badge}</span>
              <h3 className="display-font" style={{ margin: '0 0 0.3rem', fontSize: '1.65rem' }}>
                {sales.title}
              </h3>
              <p className="installation-meta mono">{sales.subtitle}</p>
              <p style={{ color: 'var(--studio-muted)', fontSize: '0.94rem', marginBottom: '1rem' }}>
                {sales.problem} {sales.solution}
              </p>

              <ul className="studio-tag-list" style={{ marginBottom: '1.25rem' }}>
                {sales.stack.map((t) => (
                  <li key={t} className="studio-tag mono">
                    {t}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="btn-magnetic"
                style={{ background: 'var(--studio-text)', color: 'var(--studio-card)', padding: '0.72rem 1.25rem', fontSize: '0.84rem' }}
                onClick={() => setSelectedProject(sales)}
              >
                <span>{projects.viewCaseStudy} →</span>
              </button>
            </div>
          </motion.article>
        )}

        {/* 3. STAGE ROW REVERSE: INTERNAL SCRIPT AUTOMATION & CI/CD */}
        {automation && (
          <motion.article
            className="project-stage-row reverse"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div>
              <span className="award-ribbon mono">{automation.badge}</span>
              <h3 className="display-font" style={{ margin: '0 0 0.3rem', fontSize: '1.65rem' }}>
                {automation.title}
              </h3>
              <p className="installation-meta mono">{automation.subtitle}</p>
              <p style={{ color: 'var(--studio-muted)', fontSize: '0.94rem', marginBottom: '1rem' }}>
                {automation.problem} {automation.solution}
              </p>

              <ul className="studio-tag-list" style={{ marginBottom: '1.25rem' }}>
                {automation.stack.map((t) => (
                  <li key={t} className="studio-tag mono">
                    {t}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="btn-magnetic"
                style={{ background: 'var(--studio-text)', color: 'var(--studio-card)', padding: '0.72rem 1.25rem', fontSize: '0.84rem' }}
                onClick={() => setSelectedProject(automation)}
              >
                <span>{projects.viewCaseStudy} →</span>
              </button>
            </div>

            <CicdAutomationWidget lang={lang} />
          </motion.article>
        )}

        {/* 4 & 5. ARCHITECTURAL DIPTYCH: THESIS & INTERN PLATFORM */}
        <div className="architectural-diptych">
          {innovation && (
            <motion.article
              className="diptych-panel"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
            >
              <div>
                <span className="award-ribbon mono">{innovation.badge}</span>
                <h3 className="display-font" style={{ margin: '0 0 0.3rem', fontSize: '1.45rem' }}>
                  {innovation.title}
                </h3>
                <p className="installation-meta mono">{innovation.subtitle}</p>
                <p style={{ color: 'var(--studio-muted)', fontSize: '0.92rem' }}>
                  {innovation.summary}
                </p>
              </div>

              <div className="flow-diagram mono">
                <span className="flow-pill">
                  {lang === 'fr' ? '1. Soumission' : '1. Submission'}
                </span>
                <span>→</span>
                <span className="flow-pill">
                  {lang === 'fr' ? '2. Modules Back-end' : '2. Back-end Logic'}
                </span>
                <span>→</span>
                <span className="flow-pill">
                  {lang === 'fr' ? '3. Base Relationnelle' : '3. Relational DB'}
                </span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
                <ul className="studio-tag-list">
                  {innovation.stack.map((t) => (
                    <li key={t} className="studio-tag mono">
                      {t}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => setSelectedProject(innovation)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--accent-studio)',
                    fontWeight: 700,
                    cursor: 'pointer',
                    fontSize: '0.86rem',
                  }}
                >
                  {projects.viewCaseStudy} →
                </button>
              </div>
            </motion.article>
          )}

          {interns && (
            <motion.article
              className="diptych-panel"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 }}
            >
              <div>
                <span className="award-ribbon mono">{interns.badge}</span>
                <h3 className="display-font" style={{ margin: '0 0 0.3rem', fontSize: '1.45rem' }}>
                  {interns.title}
                </h3>
                <p className="installation-meta mono">{interns.subtitle}</p>
                <p style={{ color: 'var(--studio-muted)', fontSize: '0.92rem' }}>
                  {interns.summary}
                </p>
              </div>

              <div className="flow-diagram mono">
                <span className="flow-pill">
                  {lang === 'fr' ? 'Suivi Stagiaires' : 'Intern Tracking'}
                </span>
                <span>↔</span>
                <span className="flow-pill">SQL / DB</span>
                <span>↔</span>
                <span className="flow-pill">
                  {lang === 'fr' ? 'Admin Système' : 'SysAdmin'}
                </span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
                <ul className="studio-tag-list">
                  {interns.stack.map((t) => (
                    <li key={t} className="studio-tag mono">
                      {t}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => setSelectedProject(interns)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--accent-studio)',
                    fontWeight: 700,
                    cursor: 'pointer',
                    fontSize: '0.86rem',
                  }}
                >
                  {projects.viewCaseStudy} →
                </button>
              </div>
            </motion.article>
          )}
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
