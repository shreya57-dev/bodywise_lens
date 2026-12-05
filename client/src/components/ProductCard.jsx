import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProductImage from './ProductImage.jsx'

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <ProductImage src={product.image_url} alt="" className="product-card-image" />
      <div className="product-card-body">
        <p className="eyebrow">{product.category}</p>
        <h2>{product.name}</h2>
        <p className="card-description">
          {product.description || 'No description has been recorded for this product.'}
        </p>
        <Link className="text-link" to={`/products/${product.slug}`} aria-label={`Inspect ${product.name}`}>
          Inspect product
          <ArrowRight aria-hidden="true" size={16} />
        </Link>
      </div>
    </article>
  )
}
