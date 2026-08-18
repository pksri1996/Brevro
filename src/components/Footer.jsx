import { Link } from 'react-router-dom'
import { categories } from '../data/products'

function Footer({ onGetInTouch }) {
  return (
    <footer className="site-footer" id="contact">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <img
            className="site-footer__logo-img"
            src="/brand/logo.png"
            alt="BREVRO"
            width="140"
            height="140"
          />
          <p>
            Your trusted B2B partner for premium coffee beans, instant coffee,
            and private labelling solutions across India.
          </p>
          {onGetInTouch ? (
            <button type="button" className="btn btn--gold btn--sm" onClick={onGetInTouch}>
              Get in Touch
            </button>
          ) : (
            <Link to="/contact" className="btn btn--gold btn--sm">
              Get in Touch
            </Link>
          )}
        </div>

        <div>
          <h4>Products</h4>
          <ul>
            {categories.map((item) => (
              <li key={item.slug}>
                <Link to={`/products/${item.slug}`}>{item.navLabel}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Company</h4>
          <ul>
            <li>
              <Link to="/about">About Us</Link>
            </li>
            <li>
              <Link to="/private-labelling">Private Labelling</Link>
            </li>
            <li>
              <Link to="/#products">Our Range</Link>
            </li>
            <li>
              <Link to="/contact">Contact / Enquiry</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4>Legal</h4>
          <ul>
            <li>
              <Link to="/privacy-policy">Privacy Policy</Link>
            </li>
            <li>
              <Link to="/terms">Terms &amp; Conditions</Link>
            </li>
            <li>
              <Link to="/cookie-policy">Cookie Policy</Link>
            </li>
            <li>
              <Link to="/shipping-policy">Shipping &amp; Delivery</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="site-footer__bottom">
        <div className="container site-footer__bottom-inner">
          <p>© {new Date().getFullYear()} BREVRO. All rights reserved.</p>
          <p className="site-footer__legal-links">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <span>|</span>
            <Link to="/terms">Terms &amp; Conditions</Link>
            <span>|</span>
            <Link to="/cookie-policy">Cookie Policy</Link>
            <span>|</span>
            <Link to="/shipping-policy">Shipping</Link>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
