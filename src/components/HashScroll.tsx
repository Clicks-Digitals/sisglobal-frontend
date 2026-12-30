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
    // The main TSO overview opens on the hero, including when it is opened again from the navbar.
    if (location.pathname === '/what-we-do/tso' && !id) {
      window.scrollTo({ top: 0, left: 0 })
      timers.push(window.setTimeout(() => window.scrollTo({ top: 0, left: 0 }), 80))
      return restore
    }
    // Links between TSO service pages open the introduction. A section address still jumps to that section.
    const tsoServicePage = (value: string) => value.startsWith('/what-we-do/tso/')
    if (pathChanged && tsoServicePage(location.pathname) && previous.startsWith('/what-we-do/tso') && !id) {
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
