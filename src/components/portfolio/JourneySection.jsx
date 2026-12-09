import React, { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'

export function JourneySection({ lang }) {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 75%'],
  })
  const scaleY = useSpring(scrollYProgress, { stiffness: 180, damping: 28 })

  const milestones =
    lang === 'fr'
      ? [
          {
            period: 'Sept. 2024 – Présent',
            tag: 'POSTE ACTUEL · TEMPS PLEIN',
            title: 'Développeur Junior — Vipp Digital Services (Vipp Interstis)',
            org: 'Cotonou, Bénin',
            summary:
              'Conception et développement d’outils internes pour l’optimisation des processus commerciaux : application de suivi des performances, automatisation de scripts internes, sécurité web, analyse de données et CI/CD (GitHub Actions).',
            chips: ['Full-Stack', 'GitHub Actions', 'Sécurité Web', 'Analyse de données'],
          },
          {
            period: 'Juil. – Août 2025 & 2025',
            tag: 'PRIX & CERTIFICATION IBM',
            title: '1er Prix Hackathon « Fantasma » & Certification IBM DevOps',
            org: 'Impact Web (Cotonou) · IBM via Coursera',
            summary:
              'Lauréate du 1er Prix avec l’équipe IW3 Event Manager (UI front-end, back-end, tests et pitch final). Validation de la certification « Introduction to DevOps » dispensée par IBM et encadrée par John J. Rofrano.',
            chips: ['1er Prix Hackathon', 'IBM DevOps', 'QR Check-in', 'Pitch Jury'],
          },
          {
            period: 'Mars 2024 – Juin 2024',
            tag: 'STAGE · 3 MOIS',
            title: 'Développeur Stagiaire — Nextmux S.A.S',
            org: 'Cotonou, Bénin · Analyse Informatique & Programmation',
            summary:
              'Développement de modules front-end et back-end pour une plateforme d’organisation de concours d’innovation et des outils internes de gestion, en équipe agile.',
            chips: ['Front-end & Back-end', 'Bases de données', 'Agile', 'DevOps de base'],
          },
          {
            period: '2021 – 2024 (Attestation 2026)',
            tag: 'MAJOR DE PROMOTION · 1RE / 70',
            title: 'Licence en Informatique de Gestion — UAC-ENEAM',
            org: 'Spécialité Analyse Informatique et Programmation · Cotonou',
            summary:
              'Diplômée 1re sur 70 étudiants avec 15,65/20 (Mention Bien). En parallèle : Attestation ASIN sur la sécurité des applications web (2024), certificat EF SET English C1 Advanced et membre active de la Communauté de Veille Technologique (2024–Présent).',
            chips: ['Major 1re/70', '15,65/20', 'ASIN Sécurité Web', 'EF SET C1'],
          },
          {
            period: 'Juin 2023 – Août 2023',
            tag: 'STAGE · 2 MOIS',
            title: 'Développeur Stagiaire — SoBAPS S.A',
            org: 'Cotonou, Bénin · Développement & Maintenance',
            summary:
              'Conception et déploiement d’un outil interne de suivi des stagiaires, administration système, gestion de bases de données, support technique et bases en cybersécurité.',
            chips: ['Plateforme Stagiaires', 'Admin Système', 'Bases de données', 'Cybersécurité'],
          },
        ]
      : [
          {
            period: 'Sept 2024 – Present',
            tag: 'CURRENT ROLE · FULL-TIME',
            title: 'Junior Developer — Vipp Digital Services (Vipp Interstis)',
            org: 'Cotonou, Benin',
            summary:
              'Designing and building internal tools to optimize commercial processes: sales performance tracker, internal script automation utility, web security, data analysis, and CI/CD (GitHub Actions).',
            chips: ['Full-Stack', 'GitHub Actions', 'Web Security', 'Data Analysis'],
          },
          {
            period: 'Jul – Aug 2025 & 2025',
            tag: '1ST PRIZE & IBM CREDENTIAL',
            title: '1st Prize “Fantasma” Hackathon & IBM DevOps Certification',
            org: 'Impact Web (Cotonou) · IBM via Coursera',
            summary:
              'Won 1st Prize with team project IW3 Event Manager (front-end UI, back-end contribution, testing, and final jury pitch). Completed IBM “Introduction to DevOps” supervised by John J. Rofrano.',
            chips: ['1st Prize Winner', 'IBM DevOps', 'QR Check-in', 'Jury Pitch'],
          },
          {
            period: 'March 2024 – June 2024',
            tag: 'INTERNSHIP · 3 MONTHS',
            title: 'Software Analysis & Programming Intern — Nextmux S.A.S',
            org: 'Cotonou, Benin',
            summary:
              'Built front-end and back-end modules for an innovation competition organization platform and internal management tools within an agile team.',
            chips: ['Front-end & Back-end', 'Databases', 'Agile', 'DevOps Basics'],
          },
          {
            period: '2021 – 2024 (Rank Cert. 2026)',
            tag: 'VALEDICTORIAN · 1ST / 70',
            title: 'B.Sc. in Management Information Systems — UAC-ENEAM',
            org: 'Software Analysis & Programming · Cotonou',
            summary:
              'Graduated 1st out of 70 students with a 15.65/20 GPA (Mention Bien). Also earned ASIN Web Application Security Certificate (2024), EF SET English C1 Advanced, and joined the Tech Watch & Professional Reading Community (2024–Present).',
            chips: ['1st/70 Valedictorian', '15.65/20 GPA', 'ASIN Web Security', 'EF SET C1'],
          },
          {
            period: 'June 2023 – August 2023',
            tag: 'INTERNSHIP · 2 MONTHS',
            title: 'Development & Maintenance Intern — SoBAPS S.A',
            org: 'Cotonou, Benin',
            summary:
              'Designed and deployed an internal intern tracking tool alongside system administration, database management, hardware support, and cybersecurity fundamentals.',
            chips: ['Intern Platform', 'System Admin', 'Databases', 'Cybersecurity'],
          },
        ]

  return (
    <section id="journey" className="journey-chapter" ref={containerRef}>
      <div className="container-wide">
        <motion.div
          style={{ marginBottom: '4rem', textAlign: 'center' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <span className="hero-kicker-tag mono" style={{ justifyContent: 'center' }}>
            03 // {lang === 'fr' ? 'TRAJECTOIRE & DISTINCTIONS' : 'CAREER & CREDENTIALS'}
          </span>
          <h2 className="chapter-giant-title display-font">
            {lang === 'fr' ? (
              <>
                Évolution, terrain &amp;{' '}
                <span className="serif-italic" style={{ color: 'var(--accent)', fontWeight: 400 }}>
                  excellence.
                </span>
              </>
            ) : (
              <>
                Progression, impact &amp;{' '}
                <span className="serif-italic" style={{ color: 'var(--accent)', fontWeight: 400 }}>
                  distinctions.
                </span>
              </>
            )}
          </h2>
        </motion.div>

        <div className="timeline-track-wrap">
          <div className="timeline-spine" aria-hidden="true">
            <motion.div className="timeline-spine-fill" style={{ scaleY }} />
          </div>

          {milestones.map((item, idx) => {
            const isLeft = idx % 2 === 0
            return (
              <div key={item.title} className="milestone-row">
                {isLeft ? (
                  <>
                    <motion.article
                      className="milestone-card"
                      initial={{ opacity: 0, x: -24 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.5 }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <span className="milestone-year-badge mono">{item.period}</span>
                        <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--jade)' }}>
                          {item.tag}
                        </span>
                      </div>
                      <h3 className="display-font" style={{ margin: '0.2rem 0 0.25rem', fontSize: '1.25rem' }}>
                        {item.title}
                      </h3>
                      <p className="mono" style={{ margin: '0 0 0.75rem', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {item.org}
                      </p>
                      <p style={{ margin: '0 0 1rem', fontSize: '0.91rem', color: 'var(--text-secondary)' }}>
                        {item.summary}
                      </p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                        {item.chips.map((c) => (
                          <span
                            key={c}
                            className="mono"
                            style={{
                              fontSize: '0.72rem',
                              padding: '0.25rem 0.6rem',
                              borderRadius: '6px',
                              background: 'var(--ink-850)',
                              border: '1px solid var(--ink-border)',
                            }}
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    </motion.article>
                    <div className="milestone-dot" aria-hidden="true" />
                    <div />
                  </>
                ) : (
                  <>
                    <div />
                    <div className="milestone-dot" aria-hidden="true" />
                    <motion.article
                      className="milestone-card"
                      initial={{ opacity: 0, x: 24 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.5 }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <span className="milestone-year-badge mono">{item.period}</span>
                        <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--jade)' }}>
                          {item.tag}
                        </span>
                      </div>
                      <h3 className="display-font" style={{ margin: '0.2rem 0 0.25rem', fontSize: '1.25rem' }}>
                        {item.title}
                      </h3>
                      <p className="mono" style={{ margin: '0 0 0.75rem', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {item.org}
                      </p>
                      <p style={{ margin: '0 0 1rem', fontSize: '0.91rem', color: 'var(--text-secondary)' }}>
                        {item.summary}
                      </p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                        {item.chips.map((c) => (
                          <span
                            key={c}
                            className="mono"
                            style={{
                              fontSize: '0.72rem',
                              padding: '0.25rem 0.6rem',
                              borderRadius: '6px',
                              background: 'var(--ink-850)',
                              border: '1px solid var(--ink-border)',
                            }}
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    </motion.article>
                  </>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
