import React, { useState } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { PROFILE } from '../../data/portfolioData'

export function ContactSection({ lang, copy }) {
  const { contact } = copy
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [status, setStatus] = useState('idle')
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormState((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      emailjs.init(PROFILE.emailjs.publicKey)
      await emailjs.send(PROFILE.emailjs.serviceId, PROFILE.emailjs.templateId, {
        from_name: formState.name,
        from_email: formState.email,
        custom_subject: formState.subject,
        message: formState.message,
      })
      setStatus('success')
      setFormState({ name: '', email: '', subject: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="contact-chapter">
      <div className="container-wide">
        <motion.div
          style={{ marginBottom: '3.25rem' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <span className="hero-kicker-tag mono">04 // {contact.sectionTitle}</span>
          <h2 className="chapter-giant-title display-font" style={{ maxWidth: '17ch' }}>
            {lang === 'fr' ? (
              <>
                Construisons votre{' '}
                <span className="serif-italic" style={{ color: 'var(--accent)', fontWeight: 400 }}>
                  prochaine solution.
                </span>
              </>
            ) : (
              <>
                Let’s engineer your{' '}
                <span className="serif-italic" style={{ color: 'var(--accent)', fontWeight: 400 }}>
                  next system.
                </span>
              </>
            )}
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '54ch', marginTop: '0.75rem' }}>
            {contact.lead}
          </p>
        </motion.div>

        <div className="contact-bento">
          <div>
            <div className="direct-channel-card">
              <div>
                <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block' }}>
                  EMAIL
                </span>
                <a href={`mailto:${PROFILE.email}`} style={{ fontWeight: 600, fontSize: '0.95rem' }}>
                  {PROFILE.email}
                </a>
              </div>
              <button
                type="button"
                className="pill-btn mono"
                onClick={handleCopyEmail}
                style={{ border: '1px solid var(--ink-border-strong)' }}
              >
                {copied ? `✓ ${contact.copiedEmail}` : contact.copyEmail}
              </button>
            </div>

            <div className="direct-channel-card">
              <div>
                <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block' }}>
                  {lang === 'fr' ? 'TÉLÉPHONE' : 'PHONE'}
                </span>
                <a href={PROFILE.phoneHref} style={{ fontWeight: 600, fontSize: '0.95rem' }}>
                  {PROFILE.phone}
                </a>
              </div>
              <i className="fa-solid fa-phone" style={{ color: 'var(--accent)' }} aria-hidden="true" />
            </div>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="direct-channel-card"
            >
              <div>
                <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block' }}>
                  GITHUB
                </span>
                <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>github.com/mury05</span>
              </div>
              <i className="fa-brands fa-github" style={{ fontSize: '1.2rem' }} aria-hidden="true" />
            </a>

            <div className="direct-channel-card">
              <div>
                <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block' }}>
                  {lang === 'fr' ? 'BASE & LANGUES' : 'LOCATION & LANGUAGES'}
                </span>
                <span style={{ fontWeight: 600, fontSize: '0.92rem', display: 'block' }}>
                  {PROFILE.location[lang]} ({PROFILE.timezone})
                </span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  {lang === 'fr'
                    ? 'Français (C1) · Anglais (C1 EF SET) · Fon (Langue maternelle)'
                    : 'French (C1) · English (C1 EF SET) · Fon (Native)'}
                </span>
              </div>
            </div>
          </div>

          <div className="form-shell">
            {status === 'success' ? (
              <div style={{ padding: '1.5rem 0' }} role="status">
                <span className="live-beacon" style={{ marginBottom: '1rem' }}>
                  ✓ {contact.form.successTitle}
                </span>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                  {contact.form.successBody}
                </p>
                <button
                  type="button"
                  className="btn-outline-pill"
                  onClick={() => setStatus('idle')}
                >
                  {contact.form.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="form-grid-2">
                <div className="input-block">
                  <label htmlFor="c-name">{contact.form.name}</label>
                  <input
                    id="c-name"
                    name="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    placeholder={contact.form.namePlaceholder}
                  />
                </div>

                <div className="input-block">
                  <label htmlFor="c-email">{contact.form.email}</label>
                  <input
                    id="c-email"
                    name="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    placeholder={contact.form.emailPlaceholder}
                  />
                </div>

                <div className="input-block full">
                  <label htmlFor="c-subject">{contact.form.subject}</label>
                  <input
                    id="c-subject"
                    name="subject"
                    type="text"
                    required
                    value={formState.subject}
                    onChange={handleChange}
                    placeholder={contact.form.subjectPlaceholder}
                  />
                </div>

                <div className="input-block full">
                  <label htmlFor="c-message">{contact.form.message}</label>
                  <textarea
                    id="c-message"
                    name="message"
                    required
                    value={formState.message}
                    onChange={handleChange}
                    placeholder={contact.form.messagePlaceholder}
                  />
                </div>

                <div className="input-block full">
                  <button
                    type="submit"
                    className="btn-magnetic"
                    style={{ width: 'fit-content' }}
                    disabled={status === 'sending'}
                  >
                    <span>
                      {status === 'sending' ? contact.form.sending : contact.form.submit}
                    </span>
                    <i className="fa-solid fa-paper-plane" aria-hidden="true" />
                  </button>
                </div>

                {status === 'error' && (
                  <div className="input-block full" role="alert" style={{ color: 'var(--accent)', fontSize: '0.86rem' }}>
                    {contact.form.errorBody}
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
