import React from 'react'

export function AboutSection({ copy }) {
  const { about } = copy

  return (
    <section id="about" className="section-block">
      <div className="container-shell">
        <div className="section-header">
          <div className="section-kicker mono">
            <span className="section-kicker-num">{about.sectionIndex}</span>
            <span>{about.sectionTitle}</span>
          </div>
          <h2 className="section-lead">{about.lead}</h2>
        </div>

        <div className="about-layout">
          <div className="about-prose">
            {about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div>
            <h3 className="methodology-title mono">{about.methodologyTitle}</h3>
            <div className="methodology-grid">
              {about.methodology.map((item) => (
                <article key={item.step} className="method-card">
                  <span className="method-step mono">{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
