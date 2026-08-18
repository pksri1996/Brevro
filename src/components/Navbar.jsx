import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { categories } from '../data/products'

function Chevron() {
  return (
    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M2.5 4.5 6 8l3.5-3.5" />
    </svg>
  )
}

function sectionHref(hash) {
  return `/${hash}`
}

function Navbar({ onGetInTouch, privateActive = false }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const location = useLocation()
  const isHome = location.pathname === '/'
  const isPrivatePage = privateActive || location.pathname === '/private-labelling'

  const closeMenu = () => {
    setMenuOpen(false)
    setOpenDropdown(null)
  }

  const toggleDropdown = (key) => {
    setOpenDropdown((prev) => (prev === key ? null : key))
  }

  const homeLink = (hash, label) => (
    <Link to={isHome ? hash : sectionHref(hash)} onClick={closeMenu}>
      {label}
    </Link>
  )

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="logo" onClick={closeMenu}>
          <img
            className="logo__img"
            src="/brand/logo.png"
            alt="BREVRO"
            width="120"
            height="120"
            decoding="async"
          />
        </Link>

        <button
          className="nav-toggle"
          type="button"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            {menuOpen ? (
              <path d="M6 6l12 12M18 6 6 18" />
            ) : (
              <>
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </>
            )}
          </svg>
        </button>

        <nav className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
          {homeLink('#home', 'Home')}

          <div className={`nav-dropdown ${openDropdown === 'products' ? 'is-open' : ''}`}>
            <button type="button" onClick={() => toggleDropdown('products')}>
              Products <Chevron />
            </button>
            <div className="nav-dropdown__menu">
              {categories.map((item) => (
                <Link
                  key={item.slug}
                  to={`/products/${item.slug}`}
                  onClick={closeMenu}
                >
                  {item.navLabel}
                </Link>
              ))}
            </div>
          </div>

          <div className={`nav-dropdown ${openDropdown === 'types' ? 'is-open' : ''}`}>
            <button type="button" onClick={() => toggleDropdown('types')}>
              Coffee Types <Chevron />
            </button>
            <div className="nav-dropdown__menu">
              <Link to="/products/green-coffee-arabica" onClick={closeMenu}>
                Arabica
              </Link>
              <Link to="/products/green-coffee-robusta" onClick={closeMenu}>
                Robusta
              </Link>
              <Link to="/products/roasted-coffee-beans" onClick={closeMenu}>
                Blends & Roasts
              </Link>
            </div>
          </div>

          <div className={`nav-dropdown ${openDropdown === 'private' ? 'is-open' : ''}`}>
            <button
              type="button"
              className={isPrivatePage ? 'nav-link-active' : undefined}
              onClick={() => toggleDropdown('private')}
            >
              Private Labelling <Chevron />
            </button>
            <div className="nav-dropdown__menu">
              <Link to="/private-labelling" onClick={closeMenu}>
                Overview
              </Link>
              <Link to="/private-labelling#packaging" onClick={closeMenu}>
                Packaging
              </Link>
              <Link to="/private-labelling#customise" onClick={closeMenu}>
                Customisation
              </Link>
              <Link to="/private-labelling#inquiry" onClick={closeMenu}>
                Send Inquiry
              </Link>
            </div>
          </div>

          <Link
            to="/about"
            className={location.pathname === '/about' ? 'nav-link-active' : undefined}
            onClick={closeMenu}
          >
            About Us
          </Link>

          <Link
            to="/contact"
            className={location.pathname === '/contact' ? 'nav-link-active' : undefined}
            onClick={closeMenu}
          >
            Contact Us
          </Link>
        </nav>

        <button type="button" className="btn btn--gold btn--sm navbar__cta" onClick={onGetInTouch}>
          Get in Touch
        </button>
      </div>
    </header>
  )
}

export default Navbar
