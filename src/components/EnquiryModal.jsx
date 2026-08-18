import { useEffect, useState } from 'react'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase'

const initialForm = {
  name: '',
  businessName: '',
  email: '',
  phone: '',
  message: '',
}

function EnquiryModal({ open, onClose }) {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState({ type: '', message: '' })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!open) return undefined

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!open) return null

  const update = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus({ type: '', message: '' })
    setSubmitting(true)

    try {
      await addDoc(collection(db, 'enquiries'), {
        name: form.name.trim(),
        businessName: form.businessName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        message: form.message.trim(),
        createdAt: serverTimestamp(),
      })

      setForm(initialForm)
      setStatus({
        type: 'ok',
        message: 'Thank you. Your enquiry has been submitted.',
      })
    } catch (err) {
      console.error(err)
      setStatus({
        type: 'err',
        message:
          'Could not submit enquiry. Check your Firebase config in firebase.js / .env.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div
      className="modal-overlay"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="enquiry-title">
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        <h2 id="enquiry-title">Get in Touch</h2>
        <p>Tell us about your bulk coffee or private labelling needs.</p>

        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                required
                value={form.name}
                onChange={update('name')}
                placeholder="Your name"
              />
            </div>
            <div className="field">
              <label htmlFor="businessName">Business Name</label>
              <input
                id="businessName"
                name="businessName"
                required
                value={form.businessName}
                onChange={update('businessName')}
                placeholder="Company name"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={update('email')}
                placeholder="you@company.com"
              />
            </div>
            <div className="field">
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                value={form.phone}
                onChange={update('phone')}
                placeholder="+91 ..."
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="message">Message / Inquiry</label>
            <textarea
              id="message"
              name="message"
              required
              value={form.message}
              onChange={update('message')}
              placeholder="Share product interest, MOQ, or private labelling details"
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn--gold" disabled={submitting}>
              {submitting ? 'Sending…' : 'Submit Enquiry'}
            </button>
          </div>

          {status.message ? (
            <p className={`form-status form-status--${status.type}`}>{status.message}</p>
          ) : null}
        </form>
      </div>
    </div>
  )
}

export default EnquiryModal
