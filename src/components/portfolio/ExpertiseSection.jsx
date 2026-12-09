import React from 'react'

export function ExpertiseSection({ copy }) {
  const { expertise } = copy

  return (
    <section id="expertise" className="section-block">
      <div className="container-shell">
        <div className="section-header">
          <div className="section-kicker mono">
            <span className="section-kicker-num">{expertise.sectionIndex}</span>
            <span>{expertise.sectionTitle}</span>
          </div>
          <h2 className="section-lead">{expertise.lead}</h2>
        </div>

        <div className="expertise-grid">
          {expertise.domains.map((domain) => (
            <article key={domain.id} className="domain-card">
              <div>
                <h3>{domain.title}</h3>
                <p style={{ marginTop: '0.35rem' }}>{domain.summary}</p>
              </div>

              <ul className="tech-tag-list">
                {domain.items.map((tech) => (
                  <li key={tech} className="tech-tag mono">
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
