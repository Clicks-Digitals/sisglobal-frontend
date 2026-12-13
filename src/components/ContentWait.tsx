import { Navigate } from 'react-router-dom'

import { useContentSettled } from '@/content/store'

/**
 * Shown where a page cannot find what its address names.
 *
 * The content on screen may be a copy kept from an earlier visit, and the entry may have
 * been published since. So the page waits, empty, until the API has confirmed what exists
 * (or has failed to answer), and only then leaves for `to`.
 */
export default function Missing({ to }: { to: string }) {
  const settled = useContentSettled()
  if (settled) return <Navigate to={to} replace />
  return <main className="content-wait" aria-busy="true" />
}
