import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import EnquiryModal from '../components/EnquiryModal'

const initialForm = {
  name: '',
  email: '',
  company: '',
  subject: '',
  message: '',
}

const helpCards = [
  {
    title: 'General Enquiries',
    text: 'Questions about our range, MOQs, pricing, or how to get started with BREVRO.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M6 8h10v9a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V8h1z" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      </svg>
    ),
  },
  {
    title: 'Partnerships',
    text: 'Distributor, reseller, and long-term supply partnerships across India.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M8 11c0-2 1.5-3.5 4-3.5s4 1.5 4 3.5" />
        <path d="M5 18c1.5-3 3.5-4.5 7-4.5s5.5 1.5 7 4.5" />
      </svg>
    ),
  },
  {
    title: 'Private Labelling',
    text: 'Custom blends, packaging, and brand-ready coffee programmes.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M7 4h10v16H7z" />
        <path d="M10 8h4M10 12h4" />
      </svg>
    ),
  },
  {
    title: 'Export Enquiries',
    text: 'Bulk export requirements, documentation support, and international supply.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="8" />
        <path d="M4 12h16M12 4c2.5 2.8 2.5 13.2 0 16M12 4c-2.5 2.8-2.5 13.2 0 16" />
      </svg>
    ),
  },
]

function ContactPage() {
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState({ type: '', message: '' })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const update = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus({ type: '', message: '' })
    setSubmitting(true)

    try {
      await addDoc(collection(db, 'enquiries'), {
        type: 'contact',
        name: form.name.trim(),
        email: form.email.trim(),
        businessName: form.company.trim(),
        subject: form.subject,
        message: form.message.trim(),
        createdAt: serverTimestamp(),
      })
      setForm(initialForm)
      setStatus({ type: 'ok', message: 'Thank you. Your message has been sent.' })
    } catch (err) {
      console.error(err)
      setStatus({
        type: 'err',
        message: 'Could not send message. Check your Firebase config in firebase.js / .env.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <Navbar onGetInTouch={() => setModalOpen(true)} />

      <main className="contact-page">
        <section
          className="contact-hero"
          style={{ backgroundImage: 'url(/products/contact-hero.jpg)' }}
        >
          <div className="contact-hero__content">
            <h1>Contact Us</h1>
            <div className="contact-hero__divider" aria-hidden="true">
              <span />
              <svg viewBox="0 0 24 24" fill="currentColor">
                <ellipse cx="12" cy="12" rx="4" ry="5.5" />
              </svg>
              <span />
            </div>
            <p>
              We&apos;d love to hear from you. Whether you have a question about our
              products, partnership opportunities, or anything else — our team is
              ready to answer all your queries.
            </p>
          </div>
        </section>

        <section className="section section--cream">
          <div className="container contact-grid">
            <div className="contact-form-wrap">
              <h2>Send Us a Message</h2>
              <span className="contact-underline" />
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-form__row">
                  <label>
                    <span>Your Name *</span>
                    <div className="contact-input">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                        <circle cx="12" cy="8" r="3.5" />
                        <path d="M5 19c1.5-3.2 4-5 7-5s5.5 1.8 7 5" />
                      </svg>
                      <input
                        required
                        value={form.name}
                        onChange={update('name')}
                        placeholder="Enter your name"
                      />
                    </div>
                  </label>
                  <label>
                    <span>Your Email *</span>
                    <div className="contact-input">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                        <rect x="3" y="6" width="18" height="12" rx="2" />
                        <path d="m4 8 8 5 8-5" />
                      </svg>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={update('email')}
                        placeholder="Enter your email"
                      />
                    </div>
                  </label>
                </div>

                <label>
                  <span>Your Company</span>
                  <div className="contact-input">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M4 20V8l6-4 6 4v12" />
                      <path d="M10 20v-6h4v6" />
                    </svg>
                    <input
                      value={form.company}
                      onChange={update('company')}
                      placeholder="Company name"
                    />
                  </div>
                </label>

                <label>
                  <span>Subject *</span>
                  <div className="contact-input">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M8 6h12M8 12h12M8 18h12" />
                      <path d="M4 6h.01M4 12h.01M4 18h.01" />
                    </svg>
                    <select required value={form.subject} onChange={update('subject')}>
                      <option value="">Select a subject</option>
                      <option>General Enquiry</option>
                      <option>Partnership</option>
                      <option>Private Labelling</option>
                      <option>Product / Bulk Order</option>
                      <option>Export Enquiry</option>
                    </select>
                  </div>
                </label>

                <label>
                  <span>Your Message *</span>
                  <div className="contact-input contact-input--area">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M4 20h4l10-10-4-4L4 16v4z" />
                      <path d="m12 6 4 4" />
                    </svg>
                    <textarea
                      required
                      value={form.message}
                      onChange={update('message')}
                      placeholder="Tell us how we can help"
                    />
                  </div>
                </label>

                <button type="submit" className="btn contact-submit" disabled={submitting}>
                  {submitting ? 'Sending…' : 'Send Message'}
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="m4 12 16-7-6 16-2.5-6.5L4 12z" />
                  </svg>
                </button>

                <p className="contact-secure">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M12 3 5 6v5c0 5 3.5 8.5 7 10 3.5-1.5 7-5 7-10V6l-7-3z" />
                  </svg>
                  Your information is secure and will never be shared.
                </p>

                {status.message ? (
                  <p className={`form-status form-status--${status.type}`}>{status.message}</p>
                ) : null}
              </form>
            </div>

            <aside className="contact-info">
              <h2>Get in Touch</h2>
              <span className="contact-underline" />

              <div className="contact-info__item">
                <div className="contact-info__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M6 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L16 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 4 6a2 2 0 0 1 2-2z" />
                  </svg>
                </div>
                <div>
                  <h3>Phone</h3>
                  <p>+91 97178 93634</p>
                  <p>+91 88264 55191</p>
                </div>
              </div>

              <div className="contact-info__item">
                <div className="contact-info__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <rect x="3" y="6" width="18" height="12" rx="2" />
                    <path d="m4 8 8 5 8-5" />
                  </svg>
                </div>
                <div>
                  <h3>Email</h3>
                  <p>info@brevro.com</p>
                  <p>sales@brevro.com</p>
                </div>
              </div>

              <div className="contact-info__item">
                <div className="contact-info__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                </div>
                <div>
                  <h3>Address</h3>
                  <p>BREVRO Beverages Private Limited</p>
                  <p>Bengaluru, Karnataka, India</p>
                </div>
              </div>

              <div className="contact-info__item">
                <div className="contact-info__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <circle cx="12" cy="12" r="8" />
                    <path d="M12 8v4l3 2" />
                  </svg>
                </div>
                <div>
                  <h3>Business Hours</h3>
                  <p>Monday – Saturday: 9:30 AM – 6:30 PM IST</p>
                  <p>Sunday – Closed</p>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section className="section section--soft">
          <div className="container">
            <div className="section-head">
              <h2 className="section-title">We Are Here to Help You Grow</h2>
              <span className="contact-underline contact-underline--center" />
              <p className="contact-help-intro">
                Reach out to us for premium coffee solutions tailored to your business needs.
              </p>
            </div>
            <div className="contact-help-grid">
              {helpCards.map((card) => (
                <article className="contact-help-card" key={card.title}>
                  <div className="contact-help-card__icon">{card.icon}</div>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </article>
              ))}
            </div>
            <div className="contact-help-actions">
              <Link to="/private-labelling" className="btn btn--gold">
                Private Labelling
              </Link>
              <Link
                to={{ pathname: '/', hash: '#products' }}
                className="btn btn--outline"
                style={{ color: 'var(--black)', borderColor: 'rgba(0,0,0,0.2)' }}
              >
                Explore Products
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer onGetInTouch={() => setModalOpen(true)} />
      <EnquiryModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}

export default ContactPage
