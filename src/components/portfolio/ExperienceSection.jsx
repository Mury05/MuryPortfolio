import React from 'react'

export function ExperienceSection({ copy }) {
  const { experience } = copy

  return (
    <section id="experience" className="section-block">
      <div className="container-shell">
        <div className="section-header">
          <div className="section-kicker mono">
            <span className="section-kicker-num">{experience.sectionIndex}</span>
            <span>{experience.sectionTitle}</span>
          </div>
          <h2 className="section-lead">{experience.lead}</h2>
        </div>

        <div className="experience-list">
          {experience.items.map((exp) => (
            <article key={exp.company} className="exp-row">
              <div className="exp-meta">
                <span className="exp-period mono">{exp.period}</span>
                <h3>{exp.company}</h3>
                <p className="exp-location">{exp.location}</p>
              </div>

              <div className="exp-body">
                <h4 className="exp-role">{exp.role}</h4>
                <p className="exp-context">{exp.context}</p>

                <ul>
                  {exp.highlights.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>

                <ul className="tech-tag-list">
                  {exp.stack.map((tag) => (
                    <li key={tag} className="tech-tag mono">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
