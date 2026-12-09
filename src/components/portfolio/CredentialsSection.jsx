import React from 'react'

export function CredentialsSection({ copy }) {
  const { credentials } = copy

  return (
    <section id="credentials" className="section-block">
      <div className="container-shell">
        <div className="section-header">
          <div className="section-kicker mono">
            <span className="section-kicker-num">{credentials.sectionIndex}</span>
            <span>{credentials.sectionTitle}</span>
          </div>
          <h2 className="section-lead">{credentials.lead}</h2>
        </div>

        <div className="credentials-grid">
          <div>
            <h3 className="cred-col-title mono">{credentials.educationTitle}</h3>
            <div className="cred-stack">
              {credentials.education.map((edu) => (
                <article key={edu.title} className="cred-card">
                  <div className="cred-top">
                    <h3>{edu.title}</h3>
                    <span className="cred-year mono">{edu.period}</span>
                  </div>
                  <p className="cred-org">
                    {edu.subtitle} · {edu.org}
                  </p>
                  <ul>
                    {edu.details.map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h3 className="cred-col-title mono">{credentials.certificationsTitle}</h3>
            <div className="cred-stack">
              {credentials.certifications.map((cert) => (
                <article key={cert.title} className="cred-card">
                  <div className="cred-top">
                    <h3>{cert.title}</h3>
                    <span className="cred-year mono">{cert.year}</span>
                  </div>
                  <p className="cred-org">{cert.issuer}</p>
                  <p>{cert.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
