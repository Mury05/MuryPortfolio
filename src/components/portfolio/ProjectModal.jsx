import React, { useEffect } from 'react'

export function ProjectModal({ project, copy, onClose }) {
  useEffect(() => {
    if (!project) return undefined

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [project, onClose])

  if (!project) return null

  const { modal } = copy.projects

  return (
    <div
      className="modal-backdrop-custom"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="project-badge">{project.badge}</span>
            <h2 id="project-modal-title">{project.title}</h2>
            <p className="project-subtitle" style={{ marginBottom: 0 }}>
              {project.subtitle}
            </p>
          </div>

          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label={modal.close}
          >
            <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
        </div>

        <div className="modal-section">
          <h4>{modal.problem}</h4>
          <p>{project.problem}</p>
        </div>

        <div className="modal-section">
          <h4>{modal.solution}</h4>
          <p>{project.solution}</p>
        </div>

        <div className="modal-section">
          <h4>{modal.role}</h4>
          <p>{project.role}</p>
        </div>

        <div className="modal-section">
          <h4>{modal.features}</h4>
          <ul>
            {project.features.map((feat) => (
              <li key={feat}>{feat}</li>
            ))}
          </ul>
        </div>

        <div className="modal-section">
          <h4>{modal.results}</h4>
          <p>{project.results}</p>
        </div>

        <div className="modal-section">
          <h4>{modal.stack}</h4>
          <ul className="tech-tag-list" style={{ paddingLeft: 0, listStyle: 'none' }}>
            {project.stack.map((tech) => (
              <li key={tech} className="tech-tag mono">
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <div className="modal-section" style={{ marginBottom: 0 }}>
          <h4>{modal.mediaNote}</h4>
          {project.liveUrl || project.githubUrl ? (
            <div className="project-actions" style={{ marginTop: '0.5rem' }}>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-custom"
                >
                  <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
                  <span>{copy.projects.liveDemo}</span>
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary-custom"
                >
                  <i className="fa-brands fa-github" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          ) : (
            <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              {modal.mediaMissing}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
