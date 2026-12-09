import React, { useState } from 'react'
import { ProjectModal } from './ProjectModal'

export function ProjectsSection({ copy }) {
  const { projects } = copy
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredItems =
    activeFilter === 'all'
      ? projects.items
      : projects.items.filter((item) => item.category === activeFilter)

  const featuredProject = filteredItems.find((item) => item.featured)
  const secondaryProjects = filteredItems.filter((item) => !item.featured)

  return (
    <section id="projects" className="section-block">
      <div className="container-shell">
        <div className="section-header">
          <div className="section-kicker mono">
            <span className="section-kicker-num">{projects.sectionIndex}</span>
            <span>{projects.sectionTitle}</span>
          </div>
          <h2 className="section-lead">{projects.lead}</h2>
        </div>

        <div className="project-filters" role="group" aria-label={projects.sectionTitle}>
          {projects.filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className={`filter-pill ${activeFilter === filter.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter.id)}
              aria-pressed={activeFilter === filter.id}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {featuredProject && (
          <article className="featured-project">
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

            <div className="featured-specs">
              <h4>{projects.modal.features}</h4>
              <ul>
                {featuredProject.features.map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>
              <p
                style={{
                  marginTop: '1rem',
                  marginBottom: 0,
                  fontSize: '0.84rem',
                  color: 'var(--text-secondary)',
                }}
              >
                {featuredProject.results}
              </p>
            </div>
          </article>
        )}

        <div className="projects-grid">
          {secondaryProjects.map((project) => (
            <article key={project.id} className="project-card">
              <div>
                <span className="project-badge project-badge-neutral">{project.badge}</span>
                <h3>{project.title}</h3>
                <p className="project-subtitle mono">{project.subtitle}</p>
                <p className="project-summary">{project.summary}</p>
              </div>

              <div>
                <ul className="tech-tag-list" style={{ marginBottom: '1.15rem' }}>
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
            </article>
          ))}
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
