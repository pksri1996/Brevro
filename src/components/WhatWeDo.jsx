function WhatWeDo() {
  return (
    <section className="section section--cream" id="what-we-do">
      <div className="container">
        <div className="section-head">
          <p className="section-label">What We Do</p>
          <h2 className="section-title">Built for Businesses That Scale</h2>
        </div>
        <div className="services-grid">
          <article className="service-card">
            <div className="service-card__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <ellipse cx="12" cy="12" rx="4" ry="5.5" />
                <path d="M8.5 9c-1.5.8-2.5 2.2-2.5 3.8 0 2.3 2.7 4.2 6 4.2s6-1.9 6-4.2c0-1.6-1-3-2.5-3.8" />
              </svg>
            </div>
            <div>
              <h3>B2B Coffee Supply in Bulk</h3>
              <p>
                We supply high-quality coffee beans and instant coffee in bulk for
                businesses across India.
              </p>
            </div>
          </article>

          <article className="service-card">
            <div className="service-card__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M4 9h16l-1.5 10H5.5L4 9z" />
                <path d="M9 9V6a3 3 0 0 1 6 0v3" />
                <path d="M9 13h6" />
              </svg>
            </div>
            <div>
              <h3>Private Labelling in Bulk</h3>
              <p>
                Create your own brand with our end-to-end private labelling
                solutions — from product development to packaging.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

export default WhatWeDo
