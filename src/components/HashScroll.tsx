import { useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import { contactTo } from '@/data/contact'

const tsoInnerPage = /^\/what-we-do\/tso\/(rollout|managed-services|design-optimization|logistics-support)/
const tsoOverviewPreview = /^(rollout|managed-services|design-optimization|logistics-support)$/

export default function HashScroll() {
  const location = useLocation()
  const navigate = useNavigate()
  const path = useRef(location.pathname)

  useEffect(() => {
    if (location.hash === '#contact') {
      navigate(contactTo(location.pathname), { replace: true })
      return
    }
    const previous = path.current
    const pathChanged = previous !== location.pathname
    path.current = location.pathname
    const timers: number[] = []
    const restore = () => {
      path.current = previous
      timers.forEach((timer) => window.clearTimeout(timer))
    }
    const id = location.hash.replace('#', '')
    const landAtIntroduction = Boolean(
      (location.state as { landAtIntroduction?: boolean } | null)?.landAtIntroduction,
    )
    // Moving between ICT pages opens the introduction.
    if (landAtIntroduction && pathChanged) {
      const show = () => document.getElementById('work-content')?.scrollIntoView({ block: 'start' })
      show()
      // The page's height settles as it draws, so the introduction is lined up again once that is done.
      timers.push(window.setTimeout(show, 80), window.setTimeout(show, 320))
      return restore
    }
    if (tsoInnerPage.test(location.pathname)) {
      if (!pathChanged) return restore
      window.scrollTo({ top: 0, left: 0 })
      timers.push(window.setTimeout(() => window.scrollTo({ top: 0, left: 0 }), 80))
      return restore
    }
    // TSO service tabs stay on the hero, including when they are opened from another TSO page.
    if (location.pathname === '/what-we-do/tso' && tsoOverviewPreview.test(id)) {
      window.scrollTo({ top: 0, left: 0 })
      timers.push(window.setTimeout(() => window.scrollTo({ top: 0, left: 0 }), 80))
      return restore
    }
    if (!id) {
      if (pathChanged) window.scrollTo({ top: 0, left: 0 })
      return restore
    }
    if (document.querySelector('.has-tso-inner-nav')) return restore
    timers.push(window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 60))
    return restore
  }, [location.pathname, location.hash, navigate])

  return null
}
