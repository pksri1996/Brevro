import { Link } from 'react-router-dom'

function AboutUs() {
  return (
    <section className="section section--cream about-section" id="about">
      <div className="container about-grid">
        <div className="about-visual">
          <img
            src="https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=80"
            alt="Coffee manufacturing and packing"
          />
        </div>
        <div className="about-copy">
          <p className="section-label">About Us</p>
          <h2 className="section-title">Your partner for bulk coffee &amp; private labelling</h2>
          <p>
            BREVRO supplies premium instant coffee and beans with flexible order
            quantities and end-to-end support — from formulation to packaging —
            through a humidity-controlled unit built for pan India orders.
          </p>
          <ul className="about-points">
            <li>Consistent taste &amp; quality</li>
            <li>Flexible MOQs</li>
            <li>Private labelling support</li>
            <li>Pan India delivery</li>
          </ul>
          <Link
            to="/about"
            className="product-card__link"
            style={{ display: 'inline-flex', marginTop: '0.75rem' }}
          >
            View full About Us page →
          </Link>
        </div>
      </div>
    </section>
  )
}

export default AboutUs
