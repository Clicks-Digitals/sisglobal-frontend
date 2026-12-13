import type { Navigation, SiteSettings } from '@/content/types'

/*
 * The header, the footer and the site's details as the website ships them.
 * They are what visitors see until someone saves Navigation or Settings in the
 * CMS, and what the CMS shows as the starting point.
 */

export const defaultNavigation: Navigation = {
  header: [
    { id: 'about', label: 'About Us', note: '', visible: true, to: '/about' },
    {
      id: 'work',
      label: 'What We Do',
      note: '',
      visible: true,
      to: '',
      children: [
        { id: 'work-hcm', label: 'Idarat HCM', note: 'Human capital', visible: true, to: '/what-we-do/hcm' },
        { id: 'work-tso', label: 'Idarat TSO', note: 'Technical operations', visible: true, to: '/what-we-do/tso' },
        { id: 'work-ict', label: 'Identiti ICT', note: 'ICT infrastructure', visible: true, to: '/what-we-do/ict' },
        { id: 'work-industries', label: 'Industries', note: 'Sectors we serve', visible: true, to: '/what-we-do/industries' },
      ],
    },
    {
      id: 'insights',
      label: 'Insights',
      note: '',
      visible: true,
      to: '',
      children: [
        { id: 'insights-articles', label: 'Articles', note: 'Featured writing', visible: true, to: '/insights/articles' },
        { id: 'insights-news', label: 'News', note: 'Company updates', visible: true, to: '/insights/news' },
        { id: 'insights-stories', label: 'Success Stories', note: 'Project outcomes', visible: true, to: '/insights/stories' },
      ],
    },
    { id: 'career', label: 'Career', note: '', visible: true, to: '/vacancies' },
  ],
  cta: { label: 'Contact Us', visible: true },
  footer: [
    {
      id: 'explore',
      title: 'Explore',
      visible: true,
      contact: false,
      links: [
        { id: 'explore-about', label: 'About', to: '/about', visible: true },
        { id: 'explore-solutions', label: 'Solutions', to: '/what-we-do/hcm', visible: true },
        { id: 'explore-insights', label: 'Insights', to: '/insights', visible: true },
        { id: 'explore-stories', label: 'Success Stories', to: '/insights/stories', visible: true },
        { id: 'explore-industries', label: 'Industries', to: '/what-we-do/industries', visible: true },
        { id: 'explore-presence', label: 'Global Presence', to: '/about#about-presence', visible: true },
        { id: 'explore-careers', label: 'Careers', to: '/vacancies', visible: true },
      ],
    },
    {
      id: 'areas',
      title: 'Business Areas',
      visible: true,
      contact: false,
      links: [
        { id: 'areas-hcm', label: 'Idarat HCM', to: '/what-we-do/hcm', visible: true },
        { id: 'areas-tso', label: 'Idarat TSO', to: '/what-we-do/tso', visible: true },
        { id: 'areas-ict', label: 'Identiti ICT', to: '/what-we-do/ict', visible: true },
      ],
    },
    {
      id: 'contact',
      title: 'Contact',
      visible: true,
      contact: true,
      links: [{ id: 'contact-page', label: 'Contact Us', to: '/contact', visible: true }],
    },
  ],
}

export const defaultSettings: SiteSettings = {
  general: {
    siteName: 'SIS Global',
    description:
      'A Saudi integrated business solutions company combining human capital, technical services, ICT and technology-enabled delivery.',
    legal: '© 2026 SIS Global. All rights reserved.',
  },
  contact: {
    email: 'info@sisglobal.com',
    social: [
      { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/company/sis-global-hq' },
      { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/saudiintelligentsolutions' },
    ],
  },
}

export const CONTACT_PATH = '/contact'

/** How a destination is opened: a page of this website, the contact page, another website, or an email or phone link. */
export function linkKind(to: string): 'contact' | 'page' | 'web' | 'other' {
  if (to === CONTACT_PATH) return 'contact'
  if (to.startsWith('/')) return 'page'
  if (/^https?:\/\//.test(to)) return 'web'
  return 'other'
}

/** The page address of a destination, without its `#part` or `?query`. Empty for anything that is not a page. */
export function pathOf(to: string): string {
  return to.startsWith('/') ? to.split(/[?#]/)[0] : ''
}

/** Whether `path` is taken off the website: hidden itself, or under a hidden page. */
export function isHiddenPath(path: string, hidden: readonly string[]): boolean {
  return hidden.some((item) => path === item || path.startsWith(`${item}/`))
}
