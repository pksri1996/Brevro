import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import EnquiryModal from '../components/EnquiryModal'

const usps = [
  'End-to-End Manufacturing Support',
  'Flexible Order Quantities',
  'Custom Blends & Roast Profiles',
  'Multiple Packaging Options',
  'PAN India Delivery',
]

const whyCards = [
  {
    title: 'Premium Quality Coffee',
    text: 'Consistent grade selection and quality checks for a brand you can trust.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 3l2.2 4.5 5 .7-3.6 3.5.9 5L12 14.8 7.5 16.7l.9-5L4.8 8.2l5-.7L12 3z" />
      </svg>
    ),
  },
  {
    title: 'Wide Product Range',
    text: 'Instant, flavoured, green beans, and roasted options under one roof.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 7h16v12H4z" />
        <path d="M8 7V5h8v2" />
        <path d="M9 12h6" />
      </svg>
    ),
  },
  {
    title: 'Complete Customisation',
    text: 'Blend, roast, flavour, pack size, and labelling tailored to your brand.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" />
      </svg>
    ),
  },
  {
    title: 'Scalable Production',
    text: 'From starter runs to high-volume supply as your brand grows.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 19V9l4-4h8l4 4v10" />
        <path d="M9 19v-5h6v5" />
      </svg>
    ),
  },
  {
    title: 'Consistent Taste',
    text: 'Repeatable profiles so every batch matches the last.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M8 9h10v9a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V9h2z" />
        <path d="M9 9V7a3 3 0 0 1 6 0v2" />
      </svg>
    ),
  },
  {
    title: 'Faster Time to Market',
    text: 'Formulation to packaging support that helps you launch sooner.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M5 19 13 4l2 6 4 1-8 9-2-5-4-1z" />
      </svg>
    ),
  },
]

const packaging = [
  {
    title: 'Jars',
    note: '(Any Size)',
    image: '/products/jar-packaging.jpg',
  },
  {
    title: 'Sachets',
    note: '(Any Size)',
    image: '/products/sachet-packaging.jpg',
  },
  {
    title: 'Pouches',
    note: '(Any Size)',
    image: '/products/pouch-packaging.jpg',
  },
  {
    title: 'Retail & Bulk Packs',
    note: '(Custom Design)',
    image: '/products/bulk-packaging.jpg',
  },
]

const customise = [
  'Coffee Type & Grade',
  'Roast Level',
  'Unique Flavours',
  'Packaging Design & Material',
  'Branding & Labelling',
  'Pack Sizes',
]

const steps = [
  {
    title: 'Share Your Requirement',
    text: 'Tell us your product, packing, volume, and brand goals.',
  },
  {
    title: 'Get a Custom Quote',
    text: 'Receive commercial options matched to your brief.',
  },
  {
    title: 'Sample Development',
    text: 'Approve taste, format, and packaging before you scale.',
  },
  {
    title: 'Bulk Manufacturing',
    text: 'We produce to agreed specs with consistent quality.',
  },
  {
    title: 'Branding & Packaging',
    text: 'Your label, your pack — finished for shelf or bulk.',
  },
  {
    title: 'Timely Delivery',
    text: 'Dispatch across India on the schedule you need.',
  },
]

const faqs = [
  {
    q: 'What is the minimum order quantity for private labelling?',
    a: 'Private labelling MOQs are flexible based on product type and packing. Green beans start at 50kg and roasted beans at 5kg. Share your brief for an exact quote.',
  },
  {
    q: 'Can I request custom blends and flavours?',
    a: 'Yes. We support custom blends, roast profiles, and flavoured instant options across spray-dried, agglomerated, and freeze-dried formats.',
  },
  {
    q: 'Do you provide samples before bulk production?',
    a: 'Yes. Sample development is part of the process so you can approve taste, solubility, and packaging before bulk manufacturing.',
  },
  {
    q: 'Do you ship across India?',
    a: 'Yes. We cater to pan India orders with reliable logistics and timely dispatch for B2B partners.',
  },
]

const initialForm = {
  name: '',
  businessName: '',
  email: '',
  phone: '',
  products: '',
  packaging: '',
  quantity: '',
  message: '',
  consent: false,
}

function PrivateLabellingPage() {
  const location = useLocation()
  const [modalOpen, setModalOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState({ type: '', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const packRef = useRef(null)
  const formRef = useRef(null)

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [location])

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const scrollPack = (dir) => {
    packRef.current?.scrollBy({ left: dir * 280, behavior: 'smooth' })
  }

  const update = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.consent) {
      setStatus({ type: 'err', message: 'Please accept the consent checkbox to continue.' })
      return
    }

    setStatus({ type: '', message: '' })
    setSubmitting(true)

    try {
      await addDoc(collection(db, 'enquiries'), {
        type: 'private-labelling',
        name: form.name.trim(),
        businessName: form.businessName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        products: form.products,
        packaging: form.packaging,
        quantity: form.quantity,
        message: form.message.trim(),
        createdAt: serverTimestamp(),
      })
      setForm(initialForm)
      setStatus({ type: 'ok', message: 'Thank you. Your private labelling inquiry has been submitted.' })
    } catch (err) {
      console.error(err)
      setStatus({
        type: 'err',
        message: 'Could not submit inquiry. Check your Firebase config in firebase.js / .env.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <Navbar onGetInTouch={() => setModalOpen(true)} privateActive />
      <main className="pl-page">
        <section
          className="pl-hero"
          style={{ backgroundImage: 'url(/products/private-labelling-hero.jpg)' }}
        >
          <div className="pl-hero__inner">
            <div className="pl-hero__content">
              <h1 className="pl-hero__title">
                <span className="accent">Private</span> <em>Labelling</em>
              </h1>
              <p className="pl-hero__tagline">Your Brand. Our Coffee.</p>
              <p className="pl-hero__text">
                Partner with BREVRO for end-to-end private labelling — manufacturing,
                blending, packaging, and brand-ready supply built for B2B growth.
              </p>
              <div className="pl-hero__actions">
                <button type="button" className="btn btn--gold" onClick={scrollToForm}>
                  Send an Inquiry →
                </button>
                <a
                  className="btn btn--outline"
                  href="/products/private-labelling-hero.jpg"
                  download="brevro-private-labelling.jpg"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M12 4v10" />
                    <path d="m8 10 4 4 4-4" />
                    <path d="M5 18h14" />
                  </svg>
                  Download Brochure
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="pl-usp">
          <div className="container pl-usp__grid">
            {usps.map((item) => (
              <div className="pl-usp__item" key={item}>
                <span className="pl-usp__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <circle cx="12" cy="12" r="8" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section section--cream">
          <div className="container">
            <div className="section-head">
              <p className="section-label">Why Partner With BREVRO</p>
              <h2 className="section-title">Build a Successful Coffee Brand with Us</h2>
              <p className="pl-intro">
                From formulation to finished packs, we help you launch and scale a
                coffee brand with consistent quality and flexible supply.
              </p>
            </div>
            <div className="pl-why-grid">
              {whyCards.map((card) => (
                <article className="pl-why-card" key={card.title}>
                  <div className="pl-why-card__icon">{card.icon}</div>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--soft" id="packaging">
          <div className="container">
            <div className="section-head">
              <h2 className="section-title">Packaging Options</h2>
              <p className="pl-intro">Choose the pack format that fits your brand and channel.</p>
            </div>
            <div className="pl-pack-wrap">
              <button type="button" className="pl-pack-nav pl-pack-nav--prev" onClick={() => scrollPack(-1)} aria-label="Previous">
                ‹
              </button>
              <div className="pl-pack-track" ref={packRef}>
                {packaging.map((item) => (
                  <article className="pl-pack-card" key={item.title}>
                    <div className="pl-pack-card__image">
                      <img src={item.image} alt={`${item.title} packaging mockup`} />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.note}</p>
                  </article>
                ))}
              </div>
              <button type="button" className="pl-pack-nav pl-pack-nav--next" onClick={() => scrollPack(1)} aria-label="Next">
                ›
              </button>
            </div>
          </div>
        </section>

        <section className="section section--cream" id="customise">
          <div className="container">
            <div className="section-head">
              <h2 className="section-title pl-lined-title">What You Can Customise</h2>
            </div>
            <div className="pl-customise">
              {customise.map((item) => (
                <div className="pl-customise__item" key={item}>
                  <div className="pl-customise__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <circle cx="12" cy="12" r="8" />
                      <path d="M12 8v4l2.5 1.5" />
                    </svg>
                  </div>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--soft" id="inquiry" ref={formRef}>
          <div className="container pl-process-grid">
            <div>
              <p className="section-label">Process</p>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
                How It Works
              </h2>
              <ol className="pl-steps">
                {steps.map((step, index) => (
                  <li key={step.title}>
                    <span className="pl-steps__num">{index + 1}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="pl-moq">
                <h3>Minimum Order Quantity</h3>
                <div className="pl-moq__grid">
                  <div>
                    <span>Green Coffee Beans</span>
                    <strong>50 kg</strong>
                  </div>
                  <div>
                    <span>Roasted Coffee Beans</span>
                    <strong>5 kg</strong>
                  </div>
                  <div>
                    <span>Private Labelling</span>
                    <strong>Flexible MOQ</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="pl-form-card">
              <h2>Private Labelling Inquiry</h2>
              <form className="pl-form" onSubmit={handleSubmit}>
                <div className="pl-form__row">
                  <label>
                    Full Name
                    <input required value={form.name} onChange={update('name')} placeholder="Your name" />
                  </label>
                  <label>
                    Business / Company Name
                    <input
                      required
                      value={form.businessName}
                      onChange={update('businessName')}
                      placeholder="Company name"
                    />
                  </label>
                </div>
                <div className="pl-form__row">
                  <label>
                    Email
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={update('email')}
                      placeholder="you@company.com"
                    />
                  </label>
                  <label>
                    Phone / WhatsApp
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={update('phone')}
                      placeholder="+91 ..."
                    />
                  </label>
                </div>
                <div className="pl-form__row">
                  <label>
                    Interested Products
                    <select required value={form.products} onChange={update('products')}>
                      <option value="">Select product</option>
                      <option>Instant Coffee</option>
                      <option>Flavoured Instant Coffee</option>
                      <option>Green Coffee Beans</option>
                      <option>Roasted Coffee Beans</option>
                      <option>Mixed / Custom Range</option>
                    </select>
                  </label>
                  <label>
                    Preferred Packaging
                    <select required value={form.packaging} onChange={update('packaging')}>
                      <option value="">Select packaging</option>
                      <option>Jars</option>
                      <option>Sachets</option>
                      <option>Pouches</option>
                      <option>Retail & Bulk Packs</option>
                      <option>Not sure yet</option>
                    </select>
                  </label>
                </div>
                <label>
                  Estimated Quantity
                  <select required value={form.quantity} onChange={update('quantity')}>
                    <option value="">Select quantity</option>
                    <option>Under 100 kg</option>
                    <option>100 – 500 kg</option>
                    <option>500 kg – 1 ton</option>
                    <option>1 ton+</option>
                    <option>Need guidance</option>
                  </select>
                </label>
                <label>
                  Message
                  <textarea
                    required
                    value={form.message}
                    onChange={update('message')}
                    placeholder="Share flavour, roast, branding, or launch timeline details"
                  />
                </label>
                <label className="pl-form__consent">
                  <input type="checkbox" checked={form.consent} onChange={update('consent')} />
                  <span>I agree to be contacted about this private labelling inquiry.</span>
                </label>
                <button type="submit" className="btn btn--gold" disabled={submitting}>
                  {submitting ? 'Sending…' : 'Send Inquiry →'}
                </button>
                {status.message ? (
                  <p className={`form-status form-status--${status.type}`}>{status.message}</p>
                ) : null}
              </form>
            </div>
          </div>
        </section>

        <section className="section section--cream">
          <div className="container">
            <div className="section-head">
              <h2 className="section-title pl-lined-title">Frequently Asked Questions</h2>
            </div>
            <div className="pl-faq-grid">
              {faqs.map((item, index) => {
                const open = openFaq === index
                return (
                  <div className={`pl-faq ${open ? 'is-open' : ''}`} key={item.q}>
                    <button
                      type="button"
                      className="pl-faq__q"
                      onClick={() => setOpenFaq(open ? -1 : index)}
                      aria-expanded={open}
                    >
                      <span>{item.q}</span>
                      <span className="pl-faq__icon">{open ? '−' : '+'}</span>
                    </button>
                    {open ? <p className="pl-faq__a">{item.a}</p> : null}
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        <section
          className="pl-cta"
          style={{ backgroundImage: 'url(/products/instant-hero.jpg)' }}
        >
          <div className="container pl-cta__inner">
            <div>
              <h2>
                Ready to Launch Your Own <em>Coffee Brand</em>?
              </h2>
              <p>Share your brief and we will help you move from concept to shelf-ready packs.</p>
            </div>
            <div className="pl-hero__actions">
              <button type="button" className="btn btn--gold" onClick={scrollToForm}>
                Send an Inquiry →
              </button>
              <Link to="/#products" className="btn btn--outline">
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

export default PrivateLabellingPage
