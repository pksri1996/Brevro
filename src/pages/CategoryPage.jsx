import { useState } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import EnquiryModal from '../components/EnquiryModal'
import ProductPageExtras from '../components/ProductPageExtras'
import { getCatalog, getCategory, categories } from '../data/products'

function CategoryPage() {
  const { slug } = useParams()
  const category = getCategory(slug)
  const data = getCatalog(slug)
  const [modalOpen, setModalOpen] = useState(false)
  const openModal = () => setModalOpen(true)

  if (!category || !data) {
    return <Navigate to="/" replace />
  }

  return (
    <>
      <Navbar onGetInTouch={openModal} />

      <section
        className="category-hero"
        style={{ backgroundImage: `url(${category.image})` }}
      >
        <div className="category-hero__inner">
          <div className="category-hero__content">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <Link to="/#products">Products</Link>
              <span>/</span>
              <span>{category.shortTitle}</span>
            </nav>
            <p className="section-label">Product Category</p>
            <h1>{category.title}</h1>
            <p className="category-hero__intro">{category.intro}</p>
            <div className="category-hero__meta">
              {data.moq ? <span>{data.moq}</span> : null}
              {data.note ? <span>{data.note}</span> : null}
            </div>
            <button type="button" className="btn btn--gold" onClick={openModal}>
              Enquire About This Range
            </button>
          </div>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <div className="category-switcher" aria-label="Other categories">
            {categories.map((item) => (
              <Link
                key={item.slug}
                to={`/products/${item.slug}`}
                className={`category-chip ${item.slug === slug ? 'is-active' : ''}`}
              >
                {item.shortTitle}
              </Link>
            ))}
          </div>

          {data.sections.map((section) => (
            <div className="catalog-section" key={section.id} id={section.id}>
              <div className="section-head" style={{ marginBottom: '1.75rem' }}>
                <p className="section-label">Range</p>
                <h2 className="section-title" style={{ marginBottom: 0 }}>
                  {section.title}
                </h2>
              </div>

              <div
                className={`catalog-grid ${
                  section.products.length <= 3 ? 'catalog-grid--wide' : ''
                }`}
              >
                {section.products.map((product) => (
                  <article className="catalog-card" key={product.id}>
                    <div className="catalog-card__image">
                      <img src={product.image} alt={product.name} loading="lazy" />
                    </div>
                    <div className="catalog-card__body">
                      <h3>{product.name}</h3>
                      {product.summary ? <p>{product.summary}</p> : null}
                      {product.specs?.length ? (
                        <ul className="catalog-specs">
                          {product.specs.map((spec) => (
                            <li key={spec}>{spec}</li>
                          ))}
                        </ul>
                      ) : null}
                      {product.details?.length ? (
                        <ul className="catalog-details">
                          {product.details.map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                        </ul>
                      ) : null}
                      <button
                        type="button"
                        className="product-card__link"
                        onClick={openModal}
                      >
                        Request Quote →
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <ProductPageExtras currentSlug={slug} onEnquire={openModal} />
      <Footer onGetInTouch={openModal} />
      <EnquiryModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}

export default CategoryPage
