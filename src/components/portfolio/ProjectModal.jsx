import React, { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export function ProjectModal({ project, copy, onClose }) {
  useEffect(() => {
    if (!project) return undefined

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [project, onClose])

  const { modal } = copy.projects

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="modal-drawer"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '1rem',
                paddingBottom: '1.25rem',
                marginBottom: '1.5rem',
                borderBottom: '1px solid var(--ink-border)',
              }}
            >
              <div>
                <span className="milestone-year-badge mono">{project.badge}</span>
                <h2 id="case-study-title" className="display-font" style={{ margin: '0.2rem 0', fontSize: '1.7rem' }}>
                  {project.title}
                </h2>
                <p className="mono" style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {project.subtitle}
                </p>
              </div>

              <button
                type="button"
                className="pill-btn"
                onClick={onClose}
                aria-label={modal.close}
                style={{ border: '1px solid var(--ink-border-strong)' }}
              >
                <i className="fa-solid fa-xmark" aria-hidden="true" />
              </button>
            </div>

            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <div>
                <h4 className="mono" style={{ margin: '0 0 0.35rem', fontSize: '0.75rem', color: 'var(--accent)', textTransform: 'uppercase' }}>
                  {modal.problem}
                </h4>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.94rem' }}>{project.problem}</p>
              </div>

              <div>
                <h4 className="mono" style={{ margin: '0 0 0.35rem', fontSize: '0.75rem', color: 'var(--accent)', textTransform: 'uppercase' }}>
                  {modal.solution}
                </h4>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.94rem' }}>{project.solution}</p>
              </div>

              <div>
                <h4 className="mono" style={{ margin: '0 0 0.35rem', fontSize: '0.75rem', color: 'var(--accent)', textTransform: 'uppercase' }}>
                  {modal.role}
                </h4>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.94rem' }}>{project.role}</p>
              </div>

              <div>
                <h4 className="mono" style={{ margin: '0 0 0.35rem', fontSize: '0.75rem', color: 'var(--accent)', textTransform: 'uppercase' }}>
                  {modal.features}
                </h4>
                <ul style={{ margin: 0, paddingLeft: '1.2rem', color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
                  {project.features.map((feat) => (
                    <li key={feat} style={{ marginBottom: '0.3rem' }}>{feat}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mono" style={{ margin: '0 0 0.35rem', fontSize: '0.75rem', color: 'var(--accent)', textTransform: 'uppercase' }}>
                  {modal.results}
                </h4>
                <p style={{ margin: 0, color: 'var(--text-primary)', fontWeight: 500, fontSize: '0.94rem' }}>{project.results}</p>
              </div>

              {project.liveUrl && (
                <div style={{ paddingTop: '0.5rem' }}>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-magnetic"
                  >
                    <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
                    <span>{copy.projects.liveDemo}</span>
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
