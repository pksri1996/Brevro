import { Link } from 'react-router-dom'

const HERO_IMAGE = '/brand/hero-front@2x.jpg'
const HERO_IMAGE_FALLBACK = '/brand/hero-front.jpg'

const features = [
  {
    label: 'Premium Quality',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 3l2.2 4.5 5 .7-3.6 3.5.9 5L12 14.8 7.5 16.7l.9-5L4.8 8.2l5-.7L12 3z" />
      </svg>
    ),
  },
  {
    label: 'Consistent Supply',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M4 12a8 8 0 0 1 14.5-4.8" />
        <path d="M20 12a8 8 0 0 1-14.5 4.8" />
        <path d="M18 3v4h-4" />
        <path d="M6 21v-4h4" />
      </svg>
    ),
  },
  {
    label: 'Bulk Order Support',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M4 7h16v11H4z" />
        <path d="M8 7V5h8v2" />
        <path d="M9 12h6" />
      </svg>
    ),
  },
  {
    label: 'Pan India Delivery',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M3 7h13v10H3z" />
        <path d="M16 10h3l2 3v4h-5V10z" />
        <circle cx="7" cy="18.5" r="1.5" />
        <circle cx="17.5" cy="18.5" r="1.5" />
      </svg>
    ),
  },
]

function Hero() {
  return (
    <section id="home" className="hero">
      <img
        className="hero__image"
        src={HERO_IMAGE}
        srcSet={`${HERO_IMAGE_FALLBACK} 1024w, ${HERO_IMAGE} 2048w`}
        sizes="100vw"
        alt="BREVRO coffee mug with roasted beans"
        decoding="async"
        fetchPriority="high"
      />
      <div className="hero__inner">
        <div className="hero__content">
          <h1 className="hero__title">
            Premium Coffee.
            <br />
            <span className="accent">Bulk Supply.</span>
          </h1>
          <p className="hero__subtitle">
            Your trusted B2B partner for high-quality coffee beans, instant coffee
            &amp; private labelling solutions.
          </p>
          <div className="hero__actions">
            <a href="#products" className="btn btn--gold">
              Explore Products
            </a>
            <Link to="/private-labelling" className="btn btn--outline">
              Private Labelling
            </Link>
          </div>
          <div className="hero__features">
            {features.map((item) => (
              <div className="hero-feature" key={item.label}>
                <div className="hero-feature__icon">{item.icon}</div>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
