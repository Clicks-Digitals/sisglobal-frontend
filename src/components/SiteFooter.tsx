import { Link, useLocation } from 'react-router-dom'

import ContactLink from '@/components/ContactLink'
import { linkKind, pathOf } from '@/content/chrome'
import { useBrand, useIsHidden, useNavigation, useSettings } from '@/content/store'
import type { MenuLink } from '@/content/types'

function FooterLink({ link }: { link: MenuLink }) {
  const kind = linkKind(link.to)
  if (kind === 'contact') return <ContactLink>{link.label}</ContactLink>
  if (kind === 'page') return <Link to={link.to}>{link.label}</Link>
  if (kind === 'web') return <a href={link.to} target="_blank" rel="noreferrer">{link.label}</a>
  return <a href={link.to}>{link.label}</a>
}

export default function SiteFooter() {
  const location = useLocation()
  const brand = useBrand(location.pathname)
  const navigation = useNavigation()
  const { general, contact } = useSettings()
  const isHidden = useIsHidden()

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <Link to="/" className="footer-brand" aria-label={`${brand.alt} home`}>
            <img src={brand.src} alt={brand.alt} />
          </Link>
          {general.description ? <p>{general.description}</p> : null}
        </div>
        <div className="footer-links">
          {navigation.footer.map((column) =>
            column.visible === false ? null : (
              <div key={column.id}>
                <p className="footer-label">{column.title}</p>
                {column.links.map((link) =>
                  link.visible === false || isHidden(pathOf(link.to)) ? null : <FooterLink key={link.id} link={link} />,
                )}
                {column.contact && contact.email ? <a href={`mailto:${contact.email}`}>{contact.email}</a> : null}
                {column.contact
                  ? contact.social.map((item) => (
                      <a key={item.id} href={item.url} target="_blank" rel="noreferrer">{item.label}</a>
                    ))
                  : null}
              </div>
            ),
          )}
        </div>
      </div>
      {general.legal ? (
        <div className="container legal">
          <span>{general.legal}</span>
        </div>
      ) : null}
    </footer>
  )
}
