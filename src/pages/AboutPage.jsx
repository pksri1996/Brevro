import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import EnquiryModal from '../components/EnquiryModal'

const values = [
  {
    title: 'Quality First',
    text: 'We source and supply coffee that meets international quality standards, every time.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="8" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'Trust & Integrity',
    text: 'Honest partnerships built on transparency, reliability, and long-term commitment.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M8 11c0-2 1.5-3.5 4-3.5s4 1.5 4 3.5" />
        <path d="M5 18c1.5-3 3.5-4.5 7-4.5s5.5 1.5 7 4.5" />
        <path d="M7 11V9a2 2 0 0 1 2-2" />
        <path d="M17 11V9a2 2 0 0 0-2-2" />
      </svg>
    ),
  },
  {
    title: 'Consistency',
    text: 'The same great taste and grade profile in every batch you order.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <ellipse cx="12" cy="12" rx="4" ry="5.5" />
        <path d="M8.5 9c-1.5.8-2.5 2.2-2.5 3.8 0 2.3 2.7 4.2 6 4.2s6-1.9 6-4.2c0-1.6-1-3-2.5-3.8" />
      </svg>
    ),
  },
  {
    title: 'Innovation',
    text: 'Continuous improvement in blends, formats, packaging, and process.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" />
      </svg>
    ),
  },
  {
    title: 'Customer Success',
    text: 'We grow alongside our partners — from first sample to scaled supply.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="9" cy="9" r="3" />
        <circle cx="16" cy="10" r="2.5" />
        <path d="M3 19c1.2-3 3.5-4.5 6-4.5s4.8 1.5 6 4.5" />
        <path d="M13 19c.8-2.2 2.4-3.5 4.5-3.5 1.4 0 2.7.6 3.5 1.8" />
      </svg>
    ),
  },
]

const whyCards = [
  {
    title: 'Premium Quality Coffee',
    text: 'Carefully sourced beans and instant formats built for professional use.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 3l2.2 4.5 5 .7-3.6 3.5.9 5L12 14.8 7.5 16.7l.9-5L4.8 8.2l5-.7L12 3z" />
      </svg>
    ),
  },
  {
    title: 'Wide Product Range',
    text: 'Instant, flavoured, green, and roasted coffee — all under one partner.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 7h16v12H4z" />
        <path d="M8 7V5h8v2" />
      </svg>
    ),
  },
  {
    title: 'Private Labelling Expertise',
    text: 'End-to-end support from formulation and packing to brand-ready delivery.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M7 4h10v16H7z" />
        <path d="M10 8h4M10 12h4" />
      </svg>
    ),
  },
  {
    title: 'Advanced Infrastructure',
    text: 'Humidity-controlled manufacturing, blending, and packaging facilities.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 19V9l4-4h8l4 4v10" />
        <path d="M9 19v-5h6v5" />
      </svg>
    ),
  },
  {
    title: 'Reliable Supply Chain',
    text: 'Consistent availability and pan India dispatch you can plan around.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 7h13v10H3z" />
        <path d="M16 10h3l2 3v4h-5V10z" />
        <circle cx="7" cy="18.5" r="1.5" />
        <circle cx="17.5" cy="18.5" r="1.5" />
      </svg>
    ),
  },
  {
    title: 'Dedicated Support',
    text: 'A responsive team for sampling, quotes, and ongoing order coordination.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 12a8 8 0 0 1 14.5-4.8" />
        <path d="M20 12a8 8 0 0 1-14.5 4.8" />
        <path d="M18 3v4h-4" />
        <path d="M6 21v-4h4" />
      </svg>
    ),
  },
]

function LinedLabel({ children }) {
  return (
    <p className="about-lined-label">
      <span />
      {children}
      <span />
    </p>
  )
}

function AboutPage() {
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Navbar onGetInTouch={() => setModalOpen(true)} />

      <main className="about-page">
        <section className="about-hero">
          <div className="about-hero__inner">
            <div className="about-hero__copy">
              <LinedLabel>About Us</LinedLabel>
              <h1>
                Great Coffee. <span className="accent">Strong Partnerships.</span>
              </h1>
              <div className="about-hero__divider" aria-hidden="true">
                <span />
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <ellipse cx="12" cy="12" rx="4" ry="5.5" />
                </svg>
                <span />
              </div>
              <p>
                BREVRO is a B2B coffee company committed to delivering premium
                quality coffee in bulk and creating growth opportunities for
                businesses across India and beyond.
              </p>
            </div>
            <div className="about-hero__media">
              <img src="/products/about-hero.jpg" alt="BREVRO coffee mug with roasted beans" />
            </div>
          </div>
        </section>

        <section className="section section--cream about-story">
          <div className="container about-story__grid">
            <div className="about-story__media">
              <img src="/products/about-story.jpg" alt="Hands holding ripe coffee cherries" />
            </div>
            <div className="about-story__copy">
              <LinedLabel>Our Story</LinedLabel>
              <h2>Rooted in Passion. Driven by Purpose.</h2>
              <p>
                BREVRO began with a simple belief — great coffee should power great
                businesses. What started as a commitment to quality bulk supply has
                grown into a full B2B partner for beans, instant coffee, and private
                labelling.
              </p>
              <p>
                Today we help cafés, brands, distributors, and manufacturers scale
                with consistent taste, flexible order quantities, and end-to-end
                support from formulation to packaging and delivery.
              </p>
            </div>
          </div>
        </section>

        <section className="about-values">
          <div className="container">
            <div className="section-head">
              <LinedLabel>Our Values</LinedLabel>
            </div>
            <div className="about-values__grid">
              {values.map((item) => (
                <article className="about-values__item" key={item.title}>
                  <div className="about-values__icon">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--cream">
          <div className="container">
            <div className="section-head">
              <LinedLabel>Why Choose BREVRO</LinedLabel>
              <h2 className="section-title">More Than Just Coffee</h2>
              <p className="about-subhead">We provide complete solutions for your business.</p>
            </div>
            <div className="about-why-grid">
              {whyCards.map((card) => (
                <article className="about-why-card" key={card.title}>
                  <div className="about-why-card__icon">{card.icon}</div>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="about-cta"
          style={{ backgroundImage: 'url(/products/about-cta.jpg)' }}
        >
          <div className="about-cta__inner">
            <h2>Let&apos;s Brew Success Together</h2>
            <p>Partner with BREVRO and take your coffee business to the next level.</p>
            <div className="about-cta__actions">
              <button type="button" className="btn btn--gold" onClick={() => setModalOpen(true)}>
                Inquire Now →
              </button>
              <Link to="/private-labelling" className="btn btn--outline">
                Explore Private Labelling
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

export default AboutPage
