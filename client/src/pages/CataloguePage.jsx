import { useEffect, useState } from 'react'
import { Search } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { apiGet, productListPath } from '../api/catalogue.js'
import ProductCard from '../components/ProductCard.jsx'

export default function CataloguePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const category = searchParams.get('category') || ''
  const search = searchParams.get('search') || ''
  const [searchInput, setSearchInput] = useState(search)
  const [appliedSearch, setAppliedSearch] = useState(search)
  const [categories, setCategories] = useState([])
  const [categoryError, setCategoryError] = useState('')
  const [products, setProducts] = useState([])
  const [status, setStatus] = useState('loading')
  const [errorMessage, setErrorMessage] = useState('')
  const [retryKey, setRetryKey] = useState(0)
  const [requestKey, setRequestKey] = useState(`${category}|${search}|0`)

  if (appliedSearch !== search) {
    setAppliedSearch(search)
    setSearchInput(search)
  }

  const nextRequestKey = `${category}|${search}|${retryKey}`
  if (requestKey !== nextRequestKey) {
    setRequestKey(nextRequestKey)
    setStatus('loading')
  }

  useEffect(() => {
    let ignore = false

    apiGet(productListPath({ category, search }))
      .then((body) => {
        if (!ignore) {
          setProducts(Array.isArray(body.data) ? body.data : [])
          setStatus('ready')
          setErrorMessage('')
        }
      })
      .catch((error) => {
        if (!ignore) {
          setProducts([])
          setStatus('error')
          setErrorMessage(error.message)
        }
      })

    return () => {
      ignore = true
    }
  }, [category, search, retryKey])

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      if (searchInput.trim() === search) {
        return
      }
      const next = new URLSearchParams(searchParams)
      const trimmed = searchInput.trim()
      if (trimmed) {
        next.set('search', trimmed)
      } else {
        next.delete('search')
      }
      setSearchParams(next, { replace: true })
    }, 300)

    return () => window.clearTimeout(timeout)
  }, [searchInput, search, searchParams, setSearchParams])

  useEffect(() => {
    let ignore = false

    apiGet('/api/categories')
      .then((body) => {
        if (!ignore) {
          setCategories(Array.isArray(body.data) ? body.data : [])
          setCategoryError('')
        }
      })
      .catch((error) => {
        if (!ignore) {
          setCategoryError(error.message)
        }
      })

    return () => {
      ignore = true
    }
  }, [retryKey])

  function selectCategory(nextCategory) {
    const next = new URLSearchParams(searchParams)
    if (nextCategory) {
      next.set('category', nextCategory)
    } else {
      next.delete('category')
    }
    setSearchParams(next, { replace: true })
  }

  return (
    <div className="page">
      <section className="hero-copy">
        <p className="eyebrow">Product intelligence</p>
        <h1>Read a product before you decide.</h1>
        <p className="lede">
          Bodywise Lens gathers the published details for Be Bodywise products: what the brand says
          a product is for, how to use it, and the ingredient list as printed. Claims stay labelled
          as brand statements until they are checked separately.
        </p>
      </section>

      <section className="filters" aria-label="Catalogue filters">
        <div className="search-field">
          <label htmlFor="product-search">Search products</label>
          <div className="search-box">
            <Search aria-hidden="true" size={18} />
            <input
              id="product-search"
              type="search"
              value={searchInput}
              placeholder="Search by name or description"
              onChange={(event) => setSearchInput(event.target.value)}
            />
          </div>
        </div>

        <div className="category-filter">
          <p id="category-label">Category</p>
          {categoryError ? (
            <p className="inline-error" role="status">
              {categoryError}
            </p>
          ) : (
            <div className="chip-row" role="group" aria-labelledby="category-label">
              <button
                type="button"
                className={category ? 'chip' : 'chip chip-active'}
                aria-pressed={!category}
                onClick={() => selectCategory('')}
              >
                All
              </button>
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={category === item ? 'chip chip-active' : 'chip'}
                  aria-pressed={category === item}
                  onClick={() => selectCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {status === 'loading' && (
        <p className="status" role="status">
          Loading products
        </p>
      )}

      {status === 'error' && (
        <div className="notice" role="alert">
          <p>{errorMessage}</p>
          <button type="button" onClick={() => setRetryKey((value) => value + 1)}>
            Try again
          </button>
        </div>
      )}

      {status === 'ready' && products.length === 0 && (
        <div className="notice" role="status">
          <p>No products match this search{category ? ` in ${category}` : ''}.</p>
          <button
            type="button"
            onClick={() => {
              setSearchInput('')
              setSearchParams(new URLSearchParams(), { replace: true })
            }}
          >
            Clear filters
          </button>
        </div>
      )}

      {status === 'ready' && products.length > 0 && (
        <section aria-label="Products">
          <p className="result-count">
            {products.length} {products.length === 1 ? 'product' : 'products'}
          </p>
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id || product.slug} product={product} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
