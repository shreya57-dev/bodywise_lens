import { useEffect, useState } from 'react'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { ApiError, apiGet } from '../api/catalogue.js'
import IngredientItem from '../components/IngredientItem.jsx'
import ProductImage from '../components/ProductImage.jsx'

export default function ProductPage() {
  const { slug } = useParams()
  const [product, setProduct] = useState(null)
  const [ingredients, setIngredients] = useState([])
  const [status, setStatus] = useState('loading')
  const [errorMessage, setErrorMessage] = useState('')
  const [retryKey, setRetryKey] = useState(0)
  const [requestKey, setRequestKey] = useState(`${slug}|0`)

  const nextRequestKey = `${slug}|${retryKey}`
  if (requestKey !== nextRequestKey) {
    setRequestKey(nextRequestKey)
    setStatus('loading')
  }

  useEffect(() => {
    let ignore = false

    Promise.all([
      apiGet(`/api/products/${encodeURIComponent(slug)}`),
      apiGet(`/api/products/${encodeURIComponent(slug)}/ingredients`),
    ])
      .then(([productBody, ingredientBody]) => {
        if (ignore) {
          return
        }
        const rows = Array.isArray(ingredientBody.data?.ingredients)
          ? ingredientBody.data.ingredients
          : []
        setProduct(productBody.data)
        setIngredients(
          [...rows].sort((left, right) => (left.display_order ?? 0) - (right.display_order ?? 0)),
        )
        setStatus('ready')
        setErrorMessage('')
      })
      .catch((error) => {
        if (ignore) {
          return
        }
        setProduct(null)
        setIngredients([])
        setStatus(error instanceof ApiError && error.status === 404 ? 'missing' : 'error')
        setErrorMessage(error.message)
      })

    return () => {
      ignore = true
    }
  }, [slug, retryKey])

  return (
    <div className="page">
      <Link className="text-link back-link" to="/">
        <ArrowLeft aria-hidden="true" size={16} />
        Back to catalogue
      </Link>

      {status === 'loading' && (
        <p className="status" role="status">
          Loading product
        </p>
      )}

      {status === 'missing' && (
        <div className="notice" role="status">
          <h1>Product not found</h1>
          <p>This address does not match a product in the catalogue.</p>
          <Link className="button-link" to="/">
            Return to catalogue
          </Link>
        </div>
      )}

      {status === 'error' && (
        <div className="notice" role="alert">
          <p>{errorMessage}</p>
          <button type="button" onClick={() => setRetryKey((value) => value + 1)}>
            Try again
          </button>
        </div>
      )}

      {status === 'ready' && product && (
        <>
          <article className="product-detail">
            <ProductImage
              src={product.image_url}
              alt={product.name}
              className="product-detail-image"
            />
            <div>
              <p className="eyebrow">{product.category}</p>
              <h1>{product.name}</h1>
              <p className="lede">
                {product.description || 'No description has been recorded for this product.'}
              </p>
              {product.product_url && (
                <a className="text-link" href={product.product_url} target="_blank" rel="noreferrer">
                  Official product page
                  <ExternalLink aria-hidden="true" size={16} />
                </a>
              )}
            </div>
          </article>

          <section className="detail-section">
            <h2>Brand-stated positioning</h2>
            <p className="section-note">
              This is how the product page describes the product. Bodywise Lens has not
              independently verified these outcomes.
            </p>
            <p>{product.intended_benefits || 'No brand-stated positioning has been recorded.'}</p>
          </section>

          <section className="detail-section">
            <h2>Usage</h2>
            <p>{product.usage_instructions || 'No usage instructions have been recorded.'}</p>
          </section>

          <section className="detail-section">
            <h2>Precautions</h2>
            <p>{product.precautions || 'No precautions have been recorded.'}</p>
          </section>

          <section className="detail-section">
            <h2>Published ingredient list</h2>
            <p className="section-note">
              An ingredient on a published list shows that the brand listed it. That listing does
              not establish finished-product safety, effectiveness, concentration, or personal
              suitability. Partially verified means some statements have a source. It does not mean
              the ingredient is safe, approved, or fully verified. Not yet researched means no
              research text is stored. Unverified is the stored check status for that gap. Origin
              not verified means the animal-derived status is unknown. None of these labels means
              the ingredient is unsafe.
            </p>
            {ingredients.length === 0 ? (
              <p>No published ingredient list has been recorded for this product.</p>
            ) : (
              <ol className="ingredient-list">
                {ingredients.map((ingredient) => (
                  <IngredientItem key={ingredient.id} ingredient={ingredient} />
                ))}
              </ol>
            )}
          </section>
        </>
      )}
    </div>
  )
}
