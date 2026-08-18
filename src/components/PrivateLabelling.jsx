import { Link } from 'react-router-dom'

const features = [
  {
    title: 'Custom Formulation',
    text: 'Tailored blends and profiles built around your brand needs.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 3h6v4H9z" />
        <path d="M10 7v3.5L7 18h10l-3-7.5V7" />
        <path d="M8 18h8" />
      </svg>
    ),
  },
  {
    title: 'Custom Packaging',
    text: 'Jars, sachets, pouches and more — designed for your shelf.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 8h16v12H4z" />
        <path d="M8 8V6a4 4 0 0 1 8 0v2" />
      </svg>
    ),
  },
  {
    title: 'End-to-End Support',
    text: 'From concept and sampling to final delivery at scale.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v4l3 2" />
      </svg>
    ),
  },
  {
    title: 'Scalable Solutions',
    text: 'Built for startups through to large enterprise programmes.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 19V9l4-4h8l4 4v10" />
        <path d="M9 19v-5h6v5" />
      </svg>
    ),
  },
]

function PrivateLabelling() {
  return (
    <section className="section section--dark" id="private-labelling">
      <div className="container">
        <div className="section-head" style={{ textAlign: 'left' }}>
          <p className="section-label">Private Labelling</p>
          <h2 className="section-title">Build Your Brand With Us</h2>
          <Link to="/private-labelling" className="product-card__link" style={{ display: 'inline-flex' }}>
            View full private labelling page →
          </Link>
        </div>

        <div className="private-grid">
          <div className="private-visuals">
            <div className="private-visual private-visual--tall">
              <img
                src="/products/jar-packaging.jpg"
                alt="Jar packaging mockup"
              />
              <span className="private-visual__label">Jar Packaging</span>
            </div>
            <div className="private-visual private-visual--short">
              <img
                src="https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=700&q=80"
                alt="Sachet packaging mockup"
              />
              <span className="private-visual__label">Sachet Packaging</span>
            </div>
            <div className="private-visual private-visual--short">
              <img
                src="https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=700&q=80"
                alt="Pouch packaging mockup"
              />
              <span className="private-visual__label">Pouch Packaging</span>
            </div>
          </div>

          <div className="private-features">
            {features.map((feature) => (
              <div className="private-feature" key={feature.title}>
                <div className="private-feature__icon" aria-hidden="true">
                  {feature.icon}
                </div>
                <div>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default PrivateLabelling
