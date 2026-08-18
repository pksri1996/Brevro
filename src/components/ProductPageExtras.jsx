import { Link } from 'react-router-dom'
import { categories } from '../data/products'

const highlights = [
  {
    title: 'Bulk-ready supply',
    text: 'Formats and grades structured for cafés, brands, distributors, and manufacturers.',
  },
  {
    title: 'Consistent quality',
    text: 'Screen sizes, roast profiles, and instant formats maintained for repeat orders.',
  },
  {
    title: 'Flexible packing',
    text: 'From sampling quantities to bulk packing — aligned to your operational needs.',
  },
  {
    title: 'Pan India dispatch',
    text: 'Reliable logistics support so your production and retail calendars stay on track.',
  },
]

const steps = [
  {
    step: '01',
    title: 'Share requirements',
    text: 'Tell us the category, grade, flavour, roast, packing, and approximate monthly volume.',
  },
  {
    step: '02',
    title: 'Receive options',
    text: 'We recommend matching products from the range and share commercial details.',
  },
  {
    step: '03',
    title: 'Sample & confirm',
    text: 'Approve taste, solubility, and packing — then lock MOQ and delivery schedule.',
  },
  {
    step: '04',
    title: 'Scale supply',
    text: 'Move into recurring bulk supply with consistent quality lot after lot.',
  },
]

function ProductPageExtras({ currentSlug, onEnquire }) {
  const related = categories.filter((item) => item.slug !== currentSlug).slice(0, 4)

  return (
    <>
      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <p className="section-label">Why This Range</p>
            <h2 className="section-title">Built for serious B2B buyers</h2>
          </div>
          <div className="highlight-grid">
            {highlights.map((item) => (
              <article className="highlight-card" key={item.title}>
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
            <p className="section-label">How Ordering Works</p>
            <h2 className="section-title">From enquiry to dispatch</h2>
          </div>
          <div className="process-grid">
            {steps.map((item) => (
              <article className="process-card" key={item.step}>
                <span className="process-card__step">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <p className="section-label">Explore More</p>
            <h2 className="section-title">Related coffee categories</h2>
          </div>
          <div className="related-grid">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/products/${item.slug}`}
                className="related-card"
              >
                <div className="related-card__image">
                  <img src={item.cardImage} alt={item.title} loading="lazy" />
                </div>
                <div className="related-card__body">
                  <h3>{item.shortTitle}</h3>
                  <p>{item.description}</p>
                  <span className="product-card__link">View range →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band__inner">
          <div>
            <p className="section-label">Ready to order?</p>
            <h2>Need pricing, samples, or private labelling for this range?</h2>
            <p>
              Share your requirement and our team will help you shortlist the right
              product, packing, and supply plan.
            </p>
          </div>
          <button type="button" className="btn btn--gold" onClick={onEnquire}>
            Send Enquiry
          </button>
        </div>
      </section>
    </>
  )
}

export default ProductPageExtras
