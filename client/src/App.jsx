import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import CataloguePage from './pages/CataloguePage.jsx'
import ProductPage from './pages/ProductPage.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<CataloguePage />} />
          <Route path="products/:slug" element={<ProductPage />} />
          <Route
            path="*"
            element={
              <div className="page">
                <div className="notice" role="status">
                  <h1>Page not found</h1>
                  <p>This page is not part of the catalogue.</p>
                  <Link className="button-link" to="/">
                    Return to catalogue
                  </Link>
                </div>
              </div>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
