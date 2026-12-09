import React from 'react'
import { motion } from 'framer-motion'

export function CredentialsSection({ copy }) {
  const { credentials } = copy

  return (
    <section id="credentials" className="section-block">
      <div className="container-shell">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <div className="section-kicker mono">
            <span className="section-kicker-num">{credentials.sectionIndex}</span>
            <span>{credentials.sectionTitle}</span>
          </div>
          <h2 className="section-lead">{credentials.lead}</h2>
        </motion.div>

        <div className="credentials-bento">
          {credentials.education.map((edu, idx) => (
            <motion.article
              key={edu.title}
              className={`cred-card ${idx === 0 ? 'highlight bento-span-7' : idx === 1 ? 'bento-span-5' : 'bento-span-12'}`}
              style={idx === 2 ? { gridColumn: '1 / -1' } : undefined}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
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
            </motion.article>
          ))}

          {credentials.certifications.map((cert, idx) => (
            <motion.article
              key={cert.title}
              className="cred-card bento-span-4"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <div className="cred-top">
                <h3>{cert.title}</h3>
                <span className="cred-year mono">{cert.year}</span>
              </div>
              <p className="cred-org">{cert.issuer}</p>
              <p>{cert.detail}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
