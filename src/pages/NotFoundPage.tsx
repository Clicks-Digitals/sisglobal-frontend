import { useEffect } from 'react'
import { Link } from 'react-router-dom'

import { markNotFound } from '@/lib/pageStatus'

/** Shown for any address that is not a page. The server sends it with a 404 status (middleware.ts). */
export default function NotFoundPage() {
  useEffect(() => markNotFound(), [])
  return (
    <main className="not-found-page">
      <div className="container not-found-inner">
        <p className="eyebrow">404</p>
        <h1>We couldn’t find that page</h1>
        <p>The address may be mistyped, or the page may have moved.</p>
        <div className="not-found-actions">
          <Link className="button button-primary" to="/">Go to the home page</Link>
          <Link className="button button-secondary" to="/contact">Contact us</Link>
        </div>
      </div>
    </main>
  )
}
