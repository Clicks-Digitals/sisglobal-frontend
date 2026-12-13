import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

import Arrow from '@/components/Arrow'
import ContactLink from '@/components/ContactLink'
import SiteSearch from '@/components/SiteSearch'
import { linkKind, pathOf } from '@/content/chrome'
import { useBrand, useIsHidden, useNavigation } from '@/content/store'
import type { MenuLink } from '@/content/types'
import { useMediaQuery } from '@/hooks'

function linkCurrent(to: string, pathname: string) {
  const path = pathOf(to)
  return path !== '' && (pathname === path || pathname.startsWith(`${path}/`))
}

/** The part of the address the pages of a menu share, e.g. `/what-we-do`. Empty when they share none. */
function menuRoot(links: MenuLink[]) {
  const paths = links.map((link) => pathOf(link.to).split('/').filter(Boolean)).filter((parts) => parts.length > 0)
  if (paths.length === 0) return ''
  let shared = paths[0]
  for (const parts of paths) {
    let length = 0
    while (length < shared.length && length < parts.length && shared[length] === parts[length]) length += 1
    shared = shared.slice(0, length)
  }
  // When the whole of a link's address is shared, the menu belongs to the level above it.
  if (paths.some((parts) => parts.length === shared.length)) shared = shared.slice(0, -1)
  return shared.length > 0 ? `/${shared.join('/')}` : ''
}

/** The What We Do pages keep their place when moving between them, so opening the one you are in starts from the top. */
function restartsAtTop(to: string) {
  return to.startsWith('/what-we-do')
}

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const hideMenu = useRef(0)
  const location = useLocation()
  // Below this width the nav collapses into the menu, so search sits beside the menu button instead.
  const navCollapsed = useMediaQuery('(max-width: 860px)')
  const navigation = useNavigation()
  const isHidden = useIsHidden()

  const closeMenus = () => {
    window.clearTimeout(hideMenu.current)
    setMenuOpen(false)
    setOpenMenu(null)
  }

  const showMenu = (menu: string) => {
    window.clearTimeout(hideMenu.current)
    setOpenMenu(menu)
  }

  const scheduleHideMenu = () => {
    window.clearTimeout(hideMenu.current)
    hideMenu.current = window.setTimeout(() => setOpenMenu(null), 180)
  }

  // The collapsed menu covers the screen, so the page behind it stays put and Escape closes it.
  const sheetOpen = menuOpen && navCollapsed
  useEffect(() => {
    if (!sheetOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.documentElement.classList.add('nav-sheet-open')
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.classList.remove('nav-sheet-open')
      window.removeEventListener('keydown', onKey)
    }
  }, [sheetOpen])

  const brand = useBrand(location.pathname)
  // A link is left out when it is switched off, or when the page it leads to is hidden.
  const shown = (link: MenuLink) => link.visible !== false && !isHidden(pathOf(link.to))

  return (
    <header className="site-header">
      <Link
        to="/"
        className="brand"
        aria-label={`${brand.alt} home`}
        onClick={() => {
          closeMenus()
          if (location.pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' })
        }}
      >
        <img className="brand-logo-img" src={brand.src} alt={brand.alt} />
      </Link>
      {navCollapsed ? <SiteSearch onOpen={closeMenus} /> : null}
      <button className="menu-toggle" type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls="main-nav">
        <span>{menuOpen ? 'Close' : 'Menu'}</span>
        <span className="menu-lines" aria-hidden="true"><i /><i /></span>
      </button>
      <nav id="main-nav" className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Primary navigation">
        {navigation.header.map((item) => {
          if (item.visible === false) return null

          if (!item.children?.length) {
            if (!shown(item)) return null
            const kind = linkKind(item.to)
            if (kind === 'contact') {
              return <ContactLink key={item.id} onClick={closeMenus}>{item.label}</ContactLink>
            }
            if (kind !== 'page') {
              return (
                <a key={item.id} href={item.to} onClick={closeMenus} {...(kind === 'web' ? { target: '_blank', rel: 'noreferrer' } : {})}>
                  {item.label}
                </a>
              )
            }
            return (
              <NavLink key={item.id} to={item.to} className={({ isActive }) => isActive ? 'is-current' : undefined} onClick={closeMenus}>
                {item.label}
              </NavLink>
            )
          }

          const links = item.children.filter(shown)
          if (links.length === 0) return null
          const root = menuRoot(links)
          const current = root
            ? location.pathname.startsWith(root)
            : links.some((link) => linkCurrent(link.to, location.pathname))
          return (
            <div
              key={item.id}
              className={openMenu === item.id ? 'nav-item is-open' : 'nav-item'}
              onMouseEnter={() => showMenu(item.id)}
              onMouseLeave={scheduleHideMenu}
            >
              <button
                type="button"
                className={current ? 'nav-trigger is-current' : 'nav-trigger'}
                aria-expanded={openMenu === item.id}
                aria-haspopup="true"
                onClick={() => {
                  window.clearTimeout(hideMenu.current)
                  setOpenMenu((menu) => (menu === item.id ? null : item.id))
                }}
              >
                {item.label} <span className="nav-caret" aria-hidden="true" />
              </button>
              <div className="nav-dropdown">
                <div className="nav-dropdown-panel">
                  {links.map((link) => {
                    const kind = linkKind(link.to)
                    const body = (
                      <>
                        <strong>{link.label}</strong>
                        <span>{link.note}</span>
                      </>
                    )
                    if (kind === 'contact') {
                      return <ContactLink key={link.id} onClick={closeMenus}>{body}</ContactLink>
                    }
                    if (kind !== 'page') {
                      return (
                        <a key={link.id} href={link.to} onClick={closeMenus} {...(kind === 'web' ? { target: '_blank', rel: 'noreferrer' } : {})}>
                          {body}
                        </a>
                      )
                    }
                    const linkIsCurrent = linkCurrent(link.to, location.pathname)
                    return (
                      <NavLink
                        key={link.id}
                        to={link.to}
                        className={() => (linkIsCurrent ? 'is-current' : undefined)}
                        onClick={() => {
                          closeMenus()
                          if (linkIsCurrent && restartsAtTop(link.to)) window.scrollTo({ top: 0, left: 0 })
                        }}
                      >
                        {body}
                      </NavLink>
                    )
                  })}
                </div>
              </div>
            </div>
          )
        })}
        {navCollapsed ? null : <SiteSearch onOpen={closeMenus} />}
        {navigation.cta.visible === false ? null : (
          <ContactLink className="button button-primary" onClick={closeMenus}>
            {navigation.cta.label} <Arrow />
          </ContactLink>
        )}
      </nav>
    </header>
  )
}
