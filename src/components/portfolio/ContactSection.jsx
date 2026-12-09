import React, { useState } from 'react'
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
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // Fallback: focus mailto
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
    <section id="contact" className="section-block">
      <div className="container-shell">
        <div className="section-header">
          <div className="section-kicker mono">
            <span className="section-kicker-num">{contact.sectionIndex}</span>
            <span>{contact.sectionTitle}</span>
          </div>
          <h2 className="section-lead">{contact.lead}</h2>
        </div>

        <div className="contact-grid">
          <div>
            <h3 className="cred-col-title mono">{contact.directTitle}</h3>
            <div className="contact-channels">
              <div className="channel-row">
                <div>
                  <span className="channel-label mono">Email</span>
                  <a href={`mailto:${PROFILE.email}`} className="channel-value">
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="icon-btn mono"
                  onClick={handleCopyEmail}
                >
                  {copied ? contact.copiedEmail : contact.copyEmail}
                </button>
              </div>

              <div className="channel-row">
                <div>
                  <span className="channel-label mono">
                    {lang === 'fr' ? 'Téléphone' : 'Phone'}
                  </span>
                  <a href={PROFILE.phoneHref} className="channel-value">
                    {PROFILE.phone}
                  </a>
                </div>
              </div>

              <div className="channel-row">
                <div>
                  <span className="channel-label mono">GitHub</span>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="channel-value"
                  >
                    github.com/mury05
                  </a>
                </div>
                <i className="fa-brands fa-github" aria-hidden="true" />
              </div>

              <div className="channel-row">
                <div>
                  <span className="channel-label mono">LinkedIn</span>
                  {PROFILE.linkedin ? (
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="channel-value"
                    >
                      {PROFILE.linkedin}
                    </a>
                  ) : (
                    <span className="channel-value" style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                      {contact.linkedinPlaceholder}
                    </span>
                  )}
                </div>
                <i className="fa-brands fa-linkedin" aria-hidden="true" />
              </div>

              <div className="channel-row">
                <div>
                  <span className="channel-label mono">
                    {lang === 'fr' ? 'Localisation' : 'Location'}
                  </span>
                  <span className="channel-value">
                    {PROFILE.location[lang]} ({PROFILE.timezone})
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <h3 className="cred-col-title mono" style={{ marginBottom: '1.25rem' }}>
              {contact.form.title}
            </h3>

            {status === 'success' ? (
              <div className="form-feedback success" role="status">
                <strong>{contact.form.successTitle}</strong>
                <p style={{ margin: '0.4rem 0 1rem' }}>{contact.form.successBody}</p>
                <button
                  type="button"
                  className="btn-secondary-custom"
                  onClick={() => setStatus('idle')}
                >
                  {contact.form.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="form-grid">
                <div className="field-group">
                  <label htmlFor="contact-name">{contact.form.name}</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    placeholder={contact.form.namePlaceholder}
                  />
                </div>

                <div className="field-group">
                  <label htmlFor="contact-email">{contact.form.email}</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    placeholder={contact.form.emailPlaceholder}
                  />
                </div>

                <div className="field-group full">
                  <label htmlFor="contact-subject">{contact.form.subject}</label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={formState.subject}
                    onChange={handleChange}
                    placeholder={contact.form.subjectPlaceholder}
                  />
                </div>

                <div className="field-group full">
                  <label htmlFor="contact-message">{contact.form.message}</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    value={formState.message}
                    onChange={handleChange}
                    placeholder={contact.form.messagePlaceholder}
                  />
                </div>

                <div className="field-group full">
                  <button
                    type="submit"
                    className="btn-primary-custom"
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
                  <div className="field-group full">
                    <div className="form-feedback error" role="alert">
                      {contact.form.errorBody}
                    </div>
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
