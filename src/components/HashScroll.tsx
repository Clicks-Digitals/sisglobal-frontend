import { useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import { contactTo } from '@/data/contact'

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
    const showIntroduction = () => {
      const show = () => document.getElementById('work-content')?.scrollIntoView({ block: 'start' })
      show()
      // The page's height settles as it draws, so the introduction is lined up again once that is done.
      timers.push(window.setTimeout(show, 80), window.setTimeout(show, 320))
    }
    // Moving between ICT pages opens the introduction.
    if (landAtIntroduction && pathChanged) {
      showIntroduction()
      return restore
    }
    // Links between TSO pages also open the introduction. A section address still jumps to that section.
    const tsoPage = (value: string) => value === '/what-we-do/tso' || value.startsWith('/what-we-do/tso/')
    if (pathChanged && tsoPage(previous) && tsoPage(location.pathname) && !id) {
      showIntroduction()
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
