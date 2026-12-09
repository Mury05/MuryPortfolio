import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export function ExpertiseSection({ copy }) {
  const { expertise } = copy
  const [selectedId, setSelectedId] = useState(expertise.domains[0].id)
  const activeDomain =
    expertise.domains.find((d) => d.id === selectedId) || expertise.domains[0]

  return (
    <section id="expertise" className="section-block">
      <div className="container-shell">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <div className="section-kicker mono">
            <span className="section-kicker-num">{expertise.sectionIndex}</span>
            <span>{expertise.sectionTitle}</span>
          </div>
          <h2 className="section-lead">{expertise.lead}</h2>
        </motion.div>

        <div className="skills-workbench">
          <div className="domain-selector" role="tablist" aria-label={expertise.sectionTitle}>
            {expertise.domains.map((domain, idx) => (
              <button
                key={domain.id}
                type="button"
                role="tab"
                aria-selected={domain.id === activeDomain.id}
                className={`domain-btn ${domain.id === activeDomain.id ? 'active' : ''}`}
                onClick={() => setSelectedId(domain.id)}
              >
                <div>
                  <strong className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent)' }}>
                    0{idx + 1}
                  </strong>
                  <strong>{domain.title}</strong>
                  <span>{domain.summary}</span>
                </div>
                <i className="fa-solid fa-arrow-right domain-arrow" aria-hidden="true" />
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeDomain.id}
              role="tabpanel"
              className="skills-canvas"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.25 }}
            >
              <div className="artifact-topbar mono" style={{ marginBottom: '1.25rem' }}>
                <span>architecture://{activeDomain.id}</span>
                <span style={{ color: 'var(--emerald)' }}>
                  {activeDomain.items.length} modules
                </span>
              </div>

              <h3 style={{ margin: '0 0 0.45rem', fontSize: '1.4rem' }}>{activeDomain.title}</h3>
              <p style={{ margin: '0 0 1.5rem', color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                {activeDomain.summary}
              </p>

              {/* Visual Node Graph SVG */}
              <div
                style={{
                  background: 'var(--bg-page)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '12px',
                  padding: '1.15rem',
                  marginBottom: '1.35rem',
                }}
              >
                <div
                  className="mono"
                  style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}
                >
                  STACK_NODES
                </div>
                <ul className="tech-tag-list">
                  {activeDomain.items.map((tech, i) => (
                    <motion.li
                      key={tech}
                      className="tech-tag mono"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.2, delay: i * 0.04 }}
                      style={{ borderColor: 'var(--accent-border)' }}
                    >
                      {tech}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
