import { defaultNavigation, defaultSettings } from '@/content/chrome'
import { seedDocuments } from '@/content/defaults'
import { brandLogoAssets } from '@/content/defaults/work'
import { commonAddable, docTypes, sectionTypes, workAddable } from '@/content/schema'
import type { NavItem, PageDef, SiteDefinition } from '@/content/types'
import { SERVICE_CTA_LABEL } from '@/content/workUpgrade'
import { hcmNav, hcmPath } from '@/data/hcmPages'
import { ictInnerNav, ictNav, ictOverviewNav, ictProductNav, ictSolutionNav } from '@/data/ictPages'
import { tsoInnerNav, tsoNav } from '@/data/tsoPages'

/*
 * The map of the website that the CMS mirrors: the same navigation, and for
 * every public address the document (and the part of it) shown there.
 */

/** The main navigation, in the order and grouping of the public header. */
const nav: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  {
    label: 'What We Do',
    children: [
      { label: 'Idarat HCM', path: '/what-we-do/hcm' },
      { label: 'Idarat TSO', path: '/what-we-do/tso' },
      { label: 'Identiti ICT', path: '/what-we-do/ict' },
      { label: 'Industries', path: '/what-we-do/industries' },
    ],
  },
  {
    label: 'Insights',
    children: [
      { label: 'Articles', path: '/insights/articles' },
      { label: 'News', path: '/insights/news' },
      { label: 'Success Stories', path: '/insights/stories' },
    ],
  },
  { label: 'Career', path: '/vacancies' },
  { label: 'Contact Us', path: '/contact' },
]

const pages: PageDef[] = [
  {
    path: '/',
    title: 'Home',
    doc: 'home',
    add: commonAddable,
    without: [{ field: 'navLabel', why: 'The home page has no menu under its header, so sections here take no menu label.' }],
  },
  { path: '/about', title: 'About Us', doc: 'about' },
  { path: '/contact', title: 'Contact Us', doc: 'contact', add: commonAddable },

  // Insights: one list page per kind, and one page per entry. All of them show parts of the same document.
  { path: '/insights/articles', title: 'Articles', doc: 'insights', scope: { where: { kind: 'article' } }, view: 'summary', add: ['insight'], tabs: ['insights'] },
  { path: '/insights/news', title: 'News', doc: 'insights', scope: { where: { kind: 'news' } }, view: 'summary', add: ['insight'], tabs: ['insights'] },
  { path: '/insights/stories', title: 'Success Stories', doc: 'insights', scope: { where: { kind: 'story' } }, view: 'summary', add: ['insight'], tabs: ['insights'] },
  { path: '/insights/:slug', title: 'Insight', doc: 'insights', scope: { where: { slug: ':slug' } }, locked: true, tabs: ['insights'] },

  { path: '/vacancies', title: 'Career', doc: 'vacancies', view: 'summary', add: ['vacancy'] },
  { path: '/vacancies/:slug', title: 'Vacancy', doc: 'vacancies', scope: { where: { slug: ':slug' } }, locked: true },

  // Industries: the list page, and one page per industry. All of them show parts of the same document.
  { path: '/what-we-do/industries', title: 'Industries', doc: 'industries', view: 'summary', add: ['industry'] },
  { path: '/what-we-do/industries/:slug', title: 'Industry', doc: 'industries', scope: { where: { slug: ':slug' } }, locked: true },
]

/** Rows of tabs under the main navigation, by id. Pages name the rows they show. */
const tabs: Record<string, NavItem[]> = {
  insights: [
    { label: 'Articles', path: '/insights/articles' },
    { label: 'News', path: '/insights/news' },
    { label: 'Success Stories', path: '/insights/stories' },
  ],
  hcm: hcmNav.map((item) => ({ label: item.label, path: hcmPath[item.id] })),
  tso: tsoNav.map((item) => ({ label: item.label, path: tsoPath(item.id) })),
  // “Solutions & Services” and “Products & Supply” each open a second row of tabs with their service lines.
  ict: ictOverviewNav.map((item) => ({
    label: item.label,
    path: ictPath(item.id),
    ...(item.id === 'solutions-services' ? { opens: 'ict-solutions' } : item.id === 'products-supply' ? { opens: 'ict-products' } : {}),
  })),
  'ict-solutions': ictSolutionNav.map((item) => ({ label: item.label, path: ictPath(item.id) })),
  'ict-products': ictProductNav.map((item) => ({ label: item.label, path: ictPath(item.id) })),
}

function tsoPath(id: string) {
  return id === 'overview' ? '/what-we-do/tso' : `/what-we-do/tso/${id}`
}

function ictPath(id: string) {
  return id === 'overview' ? '/what-we-do/ict' : `/what-we-do/ict/${id}`
}

// Idarat HCM: one page per service line.
for (const item of hcmNav) {
  pages.push({ path: hcmPath[item.id], title: `Idarat HCM: ${item.label}`, doc: `hcm-${item.id}`, add: ['hcm-group'], tabs: ['hcm'] })
}

/*
 * Idarat TSO and Identiti ICT: a service page is one document, shown a part at a
 * time. Every section says which part it belongs to in its `service` field: the
 * id of a service, or nothing for the overview. A section added on a page is
 * given that page's value, so it stays on the page it was added to. The section
 * whose `id` names the service opens it and holds its place.
 */
const partOf = (value: string | null) => ({ where: { service: value ?? '' }, lead: 'id', keep: ['work-hero'] })

for (const item of tsoNav) {
  const path = tsoPath(item.id)
  const doc = `tso-${item.id}`
  const inner = tsoInnerNav[item.id]
  if (!inner) {
    pages.push({ path, title: `Idarat TSO: ${item.label}`, doc, add: workAddable, tabs: ['tso'] })
    continue
  }
  const row = `tso-${item.id}`
  tabs[row] = inner.map((part) => ({ label: part.label, path: part.id.endsWith('-overview') ? path : `${path}#${part.id}` }))
  for (const part of inner) {
    const overview = part.id.endsWith('-overview')
    pages.push({
      path: overview ? path : `${path}#${part.id}`,
      title: overview ? `Idarat TSO: ${item.label}` : `${item.label}: ${part.label}`,
      doc,
      scope: partOf(overview ? null : part.id),
      add: workAddable,
      tabs: ['tso', row],
    })
  }
}

// The service lines, and the three pages beside the overview: Solutions & Services, Products & Supply, How We Deliver.
const ictPages = [...ictNav, ...ictOverviewNav.filter((entry) => !ictNav.some((item) => item.id === entry.id))]

for (const item of ictPages) {
  const path = ictPath(item.id)
  const doc = `ict-${item.id}`
  const family = ictOverviewNav.some((entry) => entry.id === item.id)
  const area = ictProductNav.some((entry) => entry.id === item.id) || item.id === 'products-supply'
    ? 'ict-products'
    : ictSolutionNav.some((entry) => entry.id === item.id) || item.id === 'solutions-services'
      ? 'ict-solutions'
      : null
  const rows = ['ict', ...(area ? [area] : [])]
  const inner = family ? undefined : ictInnerNav[item.id]
  if (!inner) {
    pages.push({ path, title: `Identiti ICT: ${item.label}`, doc, add: workAddable, tabs: rows })
    continue
  }
  const row = `ict-${item.id}`
  tabs[row] = inner.map((part) => ({ label: part.label, path: part.id.endsWith('-overview') ? path : `${path}/${part.id}` }))
  for (const part of inner) {
    const overview = part.id.endsWith('-overview')
    pages.push({
      path: overview ? path : `${path}/${part.id}`,
      title: overview ? `Identiti ICT: ${item.label}` : `${item.label}: ${part.label}`,
      doc,
      scope: partOf(overview ? null : part.id),
      add: workAddable,
      tabs: [...rows, row],
    })
  }
}

export const site: SiteDefinition = {
  sectionTypes,
  docTypes,
  documents: seedDocuments,
  pages,
  nav,
  tabs,
  defaults: { navigation: defaultNavigation, settings: defaultSettings },
  upgrade: { brandLogos: brandLogoAssets(), serviceCtaLabel: SERVICE_CTA_LABEL },
}
