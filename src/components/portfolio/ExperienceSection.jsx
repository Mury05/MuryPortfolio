import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export function ExperienceSection({ copy }) {
  const { experience } = copy
  const [activeIndex, setActiveIndex] = useState(0)
  const activeExp = experience.items[activeIndex]

  return (
    <section id="experience" className="section-block">
      <div className="container-shell">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <div className="section-kicker mono">
            <span className="section-kicker-num">{experience.sectionIndex}</span>
            <span>{experience.sectionTitle}</span>
          </div>
          <h2 className="section-lead">{experience.lead}</h2>
        </motion.div>

        <div className="career-stage">
          <div className="career-rail" role="tablist" aria-label={experience.sectionTitle}>
            {experience.items.map((exp, idx) => (
              <button
                key={exp.company}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                className={`career-tab ${idx === activeIndex ? 'active' : ''}`}
                onClick={() => setActiveIndex(idx)}
              >
                <span className="tab-period mono">{exp.period}</span>
                <span className="tab-company">{exp.company}</span>
                <span className="tab-role">{exp.role}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.article
              key={activeExp.company}
              role="tabpanel"
              className="career-detail-panel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <div className="detail-header">
                <div>
                  <h3>{activeExp.company}</h3>
                  <p>{activeExp.role}</p>
                </div>
                <span className="tech-tag mono">{activeExp.location}</span>
              </div>

              <p className="detail-context">{activeExp.context}</p>

              <ul className="detail-list">
                {activeExp.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>

              <ul className="tech-tag-list">
                {activeExp.stack.map((tag) => (
                  <li key={tag} className="tech-tag mono">
                    {tag}
                  </li>
                ))}
              </ul>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
