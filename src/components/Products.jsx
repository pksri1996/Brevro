import { Link } from 'react-router-dom'
import { categories } from '../data/products'

function Products() {
  return (
    <section className="section section--cream" id="products">
      <div className="container">
        <div className="section-head">
          <p className="section-label">Our Products</p>
          <h2 className="section-title">Explore Our Coffee Range</h2>
        </div>
        <div className="products-grid">
          {categories.map((product) => (
            <Link
              key={product.slug}
              to={`/products/${product.slug}`}
              className="product-card product-card--link"
            >
              <div className="product-card__image">
                <img src={product.cardImage} alt={product.title} loading="lazy" />
              </div>
              <div className="product-card__body">
                <h3>{product.title}</h3>
                <p>{product.description}</p>
                <span className="product-card__link">View Products →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Products
