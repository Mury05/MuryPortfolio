import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const TOPOLOGY_NODES = [
  { id: 'frontend', x: 135, y: 85, color: '#ff6b4a', icon: 'UI' },
  { id: 'security', x: 330, y: 70, color: '#f4b942', icon: 'SEC' },
  { id: 'backend', x: 330, y: 195, color: '#2dd4bf', icon: 'API' },
  { id: 'data', x: 525, y: 115, color: '#818cf8', icon: 'DB' },
  { id: 'devops', x: 140, y: 275, color: '#2dd4bf', icon: 'CI' },
  { id: 'business', x: 520, y: 280, color: '#ff8568', icon: 'BIZ' },
]

const TOPOLOGY_EDGES = [
  ['frontend', 'security'],
  ['security', 'backend'],
  ['frontend', 'backend'],
  ['backend', 'data'],
  ['devops', 'frontend'],
  ['devops', 'backend'],
  ['business', 'backend'],
  ['business', 'data'],
]

export function ExpertiseSection({ lang, copy }) {
  const [activeId, setActiveId] = useState('frontend')
  const [attackTest, setAttackTest] = useState('xss')

  const domainMap = {
    frontend: {
      label: lang === 'fr' ? 'Frontend & Mobile' : 'Frontend & Mobile',
      role:
        lang === 'fr'
          ? 'Interfaces web réactives, design UI/UX et applications mobiles multiplateformes.'
          : 'Reactive web interfaces, UI/UX prototyping, and cross-platform mobile apps.',
      stack: [
        'JavaScript / TypeScript',
        'React & Next.js',
        'Vue.js & Nuxt',
        'Angular',
        'React Native',
        'Dart / Flutter',
        'Figma & Canva',
      ],
    },
    security: {
      label: lang === 'fr' ? 'Sécurité Applicative (OWASP)' : 'Web App Security (OWASP)',
      role:
        lang === 'fr'
          ? 'Attestation ASIN (2024) : analyse des vulnérabilités, évaluation des risques et contre-mesures.'
          : 'ASIN Certificate (2024): vulnerability analysis, risk assessment, and countermeasures.',
      stack: ['OWASP Top 10', 'Anti-XSS', 'Prévention SQL Injection', 'Protection CSRF', 'Validation des entrées'],
    },
    backend: {
      label: lang === 'fr' ? 'Backend & Architecture API' : 'Backend & API Architecture',
      role:
        lang === 'fr'
          ? 'Conception de services serveur modulaires, optimisation d’algorithmes et logique métier.'
          : 'Modular server-side architecture, algorithmic optimization, and business logic.',
      stack: [
        'Python (Django, FastAPI)',
        'Node.js (Express.js, AdonisJS)',
        'PHP (Laravel)',
        'Java (Spring Boot)',
        'Go (Gin)',
      ],
    },
    data: {
      label: lang === 'fr' ? 'Bases de données & Analyse' : 'Databases & Data Analysis',
      role:
        lang === 'fr'
          ? 'Modélisation relationnelle, NoSQL, exploitation analytique Python et bases IA/ML.'
          : 'Relational modeling, NoSQL stores, Python data analysis, and foundational AI/ML.',
      stack: ['SQL', 'PostgreSQL', 'Oracle', 'MongoDB', 'Python Data Analysis', 'IA / ML de base'],
    },
    devops: {
      label: lang === 'fr' ? 'DevOps & Automatisation' : 'DevOps & CI/CD Automation',
      role:
        lang === 'fr'
          ? 'Certifiée IBM Introduction to DevOps (2025) : intégration continue et scripts automatisés.'
          : 'IBM Introduction to DevOps Certified (2025): continuous integration and automated scripts.',
      stack: ['GitHub Actions (CI/CD)', 'Git & GitHub', 'GitLab', 'Automatisation de scripts', 'Admin système de base'],
    },
    business: {
      label: lang === 'fr' ? 'Gestion, Outils & Langues' : 'Management, Agile & Languages',
      role:
        lang === 'fr'
          ? 'Formation Informatique de Gestion (UAC-ENEAM) permettant de traduire les enjeux financiers et métier en solutions logicielles.'
          : 'Management Information Systems background bridging financial/business processes and software.',
      stack: [
        'Jira & Agile',
        'Comptabilité générale',
        'Gestion budgétaire & contrôle',
        'Français C1 · Anglais C1 (EF SET)',
        'Fon (Langue maternelle)',
      ],
    },
  }

  const current = domainMap[activeId]
  const nodeLookup = Object.fromEntries(TOPOLOGY_NODES.map((n) => [n.id, n]))

  return (
    <section id="expertise" className="topology-chapter">
      <div className="container-wide">
        <motion.div
          style={{ marginBottom: '3.25rem' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <span className="hero-kicker-tag mono">02 // {copy.expertise.sectionTitle}</span>
          <h2 className="chapter-giant-title display-font" style={{ maxWidth: '18ch' }}>
            {lang === 'fr' ? (
              <>
                Topologie technique{' '}
                <span className="serif-italic" style={{ color: 'var(--accent)', fontWeight: 400 }}>
                  interactive.
                </span>
              </>
            ) : (
              <>
                Interactive system{' '}
                <span className="serif-italic" style={{ color: 'var(--accent)', fontWeight: 400 }}>
                  topology.
                </span>
              </>
            )}
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '58ch', marginTop: '0.85rem' }}>
            {lang === 'fr'
              ? 'Cliquez sur n’importe quel nœud de l’architecture pour inspecter mes domaines d’intervention et visualiser les flux entre Frontend, Sécurité, Backend, Données et CI/CD.'
              : 'Select any node in the system graph to inspect how I connect Frontend, Mobile, OWASP Security, Backend APIs, Databases, and CI/CD.'}
          </p>
        </motion.div>

        <div className="topology-Arena">
          <div className="svg-graph-box">
            <div
              className="mono"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.74rem',
                color: 'var(--text-muted)',
                marginBottom: '0.5rem',
              }}
            >
              <span>SYSTEM_ARCHITECTURE_GRAPH.svg</span>
              <span style={{ color: 'var(--jade)' }}>● CLICK NODES TO INSPECT</span>
            </div>

            <svg
              viewBox="0 0 660 360"
              className="topology-svg"
              role="group"
              aria-label={copy.expertise.sectionTitle}
            >
              {/* Connection Edges */}
              {TOPOLOGY_EDGES.map(([from, to]) => {
                const a = nodeLookup[from]
                const b = nodeLookup[to]
                const isLit = from === activeId || to === activeId
                const midX = (a.x + b.x) / 2
                const path = `M ${a.x} ${a.y} Q ${midX} ${a.y}, ${b.x} ${b.y}`
                return (
                  <path
                    key={`${from}-${to}`}
                    d={path}
                    className={`topo-edge ${isLit ? 'lit' : ''}`}
                  />
                )
              })}

              {/* Interactive Nodes */}
              {TOPOLOGY_NODES.map((node) => {
                const isSelected = node.id === activeId
                const title = domainMap[node.id].label
                return (
                  <g
                    key={node.id}
                    className="topo-node-group"
                    onClick={() => setActiveId(node.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setActiveId(node.id)
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-pressed={isSelected}
                    aria-label={title}
                  >
                    {isSelected && (
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={40}
                        fill="none"
                        stroke={node.color}
                        strokeOpacity="0.35"
                        strokeWidth="2"
                      />
                    )}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isSelected ? 30 : 25}
                      fill={isSelected ? node.color : 'var(--ink-850)'}
                      stroke={node.color}
                      strokeWidth="2"
                    />
                    <text
                      x={node.x}
                      y={node.y + 4}
                      textAnchor="middle"
                      fill={isSelected ? '#07080b' : 'var(--text-primary)'}
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="700"
                      fontSize="12"
                    >
                      {node.icon}
                    </text>
                    <text
                      x={node.x}
                      y={node.y + 48}
                      textAnchor="middle"
                      fill="var(--text-primary)"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      fontWeight={isSelected ? '700' : '500'}
                      fontSize="11.5"
                    >
                      {title}
                    </text>
                  </g>
                )
              })}
            </svg>

            {/* Quick Mobile/Keyboard Pill Bar */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.75rem' }}>
              {TOPOLOGY_NODES.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => setActiveId(n.id)}
                  className="seg-btn mono"
                  style={
                    activeId === n.id
                      ? { background: 'var(--accent)', borderColor: 'var(--accent)', color: '#fff' }
                      : { color: 'var(--text-secondary)', borderColor: 'var(--ink-border-strong)' }
                  }
                >
                  {domainMap[n.id].label}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeId}
              className="topology-inspector"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22 }}
            >
              <div>
                <span className="milestone-year-badge mono">NODE // {activeId.toUpperCase()}</span>
                <h3 className="display-font" style={{ margin: '0.2rem 0 0.6rem', fontSize: '1.6rem' }}>
                  {current.label}
                </h3>
                <p style={{ margin: '0 0 1.35rem', color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                  {current.role}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {current.stack.map((item) => (
                    <span
                      key={item}
                      className="mono"
                      style={{
                        fontSize: '0.78rem',
                        padding: '0.42rem 0.78rem',
                        borderRadius: '10px',
                        background: 'var(--ink-850)',
                        border: '1px solid var(--ink-border-strong)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Interactive Mini AppSec Simulator */}
              <div className="interactive-shield-demo">
                <div
                  className="mono"
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: '0.72rem',
                    marginBottom: '0.6rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  <span>OWASP_COUNTERMEASURE_SIM</span>
                  <div style={{ display: 'flex', gap: '0.3rem' }}>
                    {['xss', 'sqli', 'csrf'].map((type) => (
                      <button
                        key={type}
                        type="button"
                        className={`seg-btn mono ${attackTest === type ? 'active' : ''}`}
                        onClick={() => setAttackTest(type)}
                      >
                        {type.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mono" style={{ fontSize: '0.75rem', lineHeight: 1.55 }}>
                  {attackTest === 'xss' && (
                    <>
                      <div style={{ color: '#f4b942' }}>Input: &lt;script&gt;stealCookie()&lt;/script&gt;</div>
                      <div style={{ color: 'var(--jade)' }}>
                        ✓ Output encoding + CSP applied → Neutralized
                      </div>
                    </>
                  )}
                  {attackTest === 'sqli' && (
                    <>
                      <div style={{ color: '#f4b942' }}>Query: &apos; OR 1=1 --</div>
                      <div style={{ color: 'var(--jade)' }}>
                        ✓ Parameterized ORM query → Injection blocked
                      </div>
                    </>
                  )}
                  {attackTest === 'csrf' && (
                    <>
                      <div style={{ color: '#f4b942' }}>POST /api/action (cross-origin)</div>
                      <div style={{ color: 'var(--jade)' }}>
                        ✓ SameSite cookie + Anti-CSRF token verified
                      </div>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
