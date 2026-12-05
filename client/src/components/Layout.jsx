import { Leaf } from 'lucide-react'
import { Link, Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <div className="site">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <Link className="brand" to="/">
          <Leaf aria-hidden="true" size={20} />
          <span>Bodywise Lens</span>
        </Link>
        <p className="tagline">Know your product. Understand your choices.</p>
      </header>
      <main id="main">
        <Outlet />
      </main>
      <footer className="site-footer">
        <p>
          Bodywise Lens reads published product information. It does not diagnose conditions or
          prove that a product will work for you.
        </p>
      </footer>
    </div>
  )
}
