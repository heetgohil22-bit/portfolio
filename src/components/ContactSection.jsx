import { useState } from 'react'
import portfolioData from '../data/portfolioData.js'

export default function ContactSection() {
  const { contact, identity } = portfolioData
  const [copied, setCopied] = useState(false)
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState({ type: 'idle', text: '' })

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(identity.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = 'mailto:' + identity.email
    }
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormState((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const isPlaceholder = !contact.formspreeEndpoint || contact.formspreeEndpoint.includes('YOUR_FORM_ID')

    if (isPlaceholder) {
      const subjectText = formState.subject || `Portfolio inquiry from ${formState.name || 'a visitor'}`
      const bodyText = [
        formState.message,
        '',
        '---',
        `From: ${formState.name || 'Not specified'}`,
        `Reply to: ${formState.email || 'Not specified'}`,
      ].join('\n')
      window.location.href = `mailto:${identity.email}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`
      setStatus({
        type: 'success',
        text: 'Opening your email app with your message pre-filled.',
      })
      return
    }

    setStatus({ type: 'sending', text: 'Sending...' })
    try {
      const response = await fetch(contact.formspreeEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formState),
      })
      if (!response.ok) throw new Error('Submission failed')
      setStatus({ type: 'success', text: contact.formSuccess })
      setFormState({ name: '', email: '', subject: '', message: '' })
    } catch {
      setStatus({ type: 'error', text: contact.formNotConnected })
    }
  }

  return (
    <section className="section contact-section section-shell" id="contact" aria-labelledby="contact-title">
      <div className="section-inner contact-grid">
        <div className="contact-lead reveal">
          <p className="micro-label section-kicker">
            <span className="eyebrow-line" />
            Have something in mind?
          </p>
          <h2 id="contact-title">{contact.title}</h2>
          <p className="contact-copy">
            I’m always happy to talk through a good idea, a collaboration, or a new challenge.
          </p>

          <div className="contact-actions">
            <a className="button button-lime contact-button" href={'mailto:' + identity.email}>
              Say hello <span aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              className="button button-quiet contact-copy-btn"
              onClick={handleCopyEmail}
            >
              {copied ? 'Email copied ✓' : 'Copy email'}
            </button>
          </div>

          <div className="contact-meta">
            <div className="contact-meta-item">
              <span className="micro-label">DIRECT EMAIL</span>
              <a href={'mailto:' + identity.email}>{identity.email}</a>
            </div>
            <div className="contact-meta-item">
              <span className="micro-label">STATUS</span>
              <span>
                <i className="status-dot" aria-hidden="true" />
                {identity.availability}
              </span>
            </div>
          </div>
        </div>

        <form className="contact-form-card reveal" onSubmit={handleSubmit}>
          <div className="contact-form-head">
            <span className="micro-label">QUICK NOTE</span>
            <span className="micro-label contact-form-reply">REPLY IN 24–48H</span>
          </div>

          <div className="contact-form-fields">
            {contact.fields.map((field) => {
              const isTextarea = field.name === 'message'
              return (
                <label className={'contact-field' + (isTextarea ? ' is-full' : '')} key={field.name}>
                  <span className="micro-label">{field.label}</span>
                  {isTextarea ? (
                    <textarea
                      name={field.name}
                      rows={4}
                      placeholder={field.placeholder}
                      value={formState[field.name]}
                      onChange={handleChange}
                      required
                    />
                  ) : (
                    <input
                      type={field.name === 'email' ? 'email' : 'text'}
                      name={field.name}
                      placeholder={field.placeholder}
                      value={formState[field.name]}
                      onChange={handleChange}
                      required={field.name !== 'subject'}
                    />
                  )}
                </label>
              )
            })}
          </div>

          <div className="contact-form-foot">
            <button
              type="submit"
              className="button button-lime"
              disabled={status.type === 'sending'}
            >
              {status.type === 'sending' ? 'Sending...' : 'Send message'}
              <span aria-hidden="true">↗</span>
            </button>
            {status.text && (
              <p className={'contact-form-status is-' + status.type} role="status">
                {status.text}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}
