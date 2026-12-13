import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'

import { useContentSettled, useIsHidden, useSeo } from '@/content/store'

function LeaveSite({ to }: { to: string }) {
  useEffect(() => {
    window.location.replace(to)
  }, [to])
  return null
}

/**
 * Applies what the CMS says about addresses before a page is shown: redirects
 * set under SEO, and pages that have been hidden (which lead to the home page).
 *
 * Both are decided only on content the API has confirmed. A copy kept from an
 * earlier visit may still hide a page that is public again, or redirect an
 * address that no longer redirects; until the API answers, such a page waits.
 */
export default function SiteGate({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const seo = useSeo()
  const isHidden = useIsHidden()
  const settled = useContentSettled()
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname

  const redirect = seo?.redirects.find((item) => item.from === path)
  const target = redirect?.to.split(/[?#]/)[0].replace(/\/+$/, '')
  // A redirect that points at its own address would never end.
  const leaves = Boolean(redirect) && target !== path
  const hidden = path !== '/' && isHidden(path)

  if (leaves || hidden) {
    if (!settled) return <main className="content-wait" aria-busy="true" />
    if (redirect && leaves) {
      return redirect.to.startsWith('/') ? <Navigate to={redirect.to} replace /> : <LeaveSite to={redirect.to} />
    }
    return <Navigate to="/" replace />
  }
  return children
}
