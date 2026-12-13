import type { ImageRef, Section } from '@/content/types'

/*
 * Idarat TSO and Identiti ICT pages used to be drawn by rules read off the content: a block's heading,
 * its wording and which of its parts were filled in decided where it showed and how it was laid out.
 * Every section now carries that explicitly:
 *
 *   service   which part of the page it belongs to ('' is the overview, otherwise the service it sits under)
 *   layout    how a content block is arranged
 *   join      a logo strip or call to action drawn inside the band of the section above it
 *   brands    brand logos as pictures, instead of names looked up in a table
 *
 * `upgradeWork` writes those down for content saved before they existed, by asking the old rules one
 * last time. It leaves sections that already carry them alone, so running it again changes nothing.
 * The API runs the same steps over stored content (Backend/apps/api/services/upgrade.py); the two are
 * checked against each other in the tests.
 */

type Fields = Record<string, unknown>
type Old = Section & Fields

export type WorkFamily = 'tso' | 'ict'

/** The label the closing button of a service has always shown on the website. */
export const SERVICE_CTA_LABEL = 'Talk to Our Team'

const PROCESS_TITLE = 'How We Work'
const SCOPE_TITLE = 'Typical Solution Scope'
const ECOSYSTEM_TITLE = 'Technology Ecosystem'

/** Steps of “How We Work”, which used to be recognised by how their paragraph starts. */
const processSteps = [
  'Site survey and readiness verification',
  'Installation to vendor specification',
  'Commissioning and configuration',
  'Integration and verification',
]

function filled(value: unknown): boolean {
  if (value === null || value === undefined) return false
  if (typeof value === 'string') return value.trim() !== ''
  if (Array.isArray(value)) return value.length > 0
  return true
}

const text = (value: unknown): string => (typeof value === 'string' ? value : '')
const rows = (value: unknown): Fields[] => (Array.isArray(value) ? (value as Fields[]) : [])
const lines = (value: unknown): string[] => (Array.isArray(value) ? (value as string[]) : [])

const isBlock = (section: Old) => section.type === 'work-section'
const linkLabel = (section: Old) => text((section.link as Fields | undefined)?.label)

/** A service line as it was offered on an overview page: tags and a link to its own page. */
const wasOffer = (section: Old) => isBlock(section) && filled(section.chips) && filled(linkLabel(section))
const wasEcosystem = (section: Old) => section.title === ECOSYSTEM_TITLE
const wasReasons = (section: Old) =>
  ['Why Idarat TSO', 'Why Identiti ICT', 'Why Idarat HCM'].some((start) => text(section.title).startsWith(start))
const wasIctReasons = (section: Old) => text(section.title).startsWith('Why Identiti ICT')

function polish(copy: string): string {
  const cleaned = copy.replace(/^[\s.,;:]+/, '').trim()
  if (!cleaned) return copy
  return cleaned[0].toUpperCase() + cleaned.slice(1)
}

/** The lead paragraphs and the steps of a “How We Work” block, as the website has always shown them. */
function splitProcess(paragraphs: string[]) {
  const lead: string[] = []
  const steps: { title: string; copy: string }[] = []
  for (const paragraph of paragraphs) {
    const title = processSteps.find((step) => paragraph.toLowerCase().startsWith(step.toLowerCase()))
    if (title) steps.push({ title, copy: polish(paragraph.slice(title.length)) })
    else lead.push(paragraph)
  }
  return { lead, steps }
}

function unique(items: string[]): string[] {
  return [...new Set(items)]
}

/** Group cards, as opposed to rows of short brand names, which were told apart by how long the entries are. */
function wereGroupCards(groups: Fields[]): boolean {
  if (groups.some((group) => filled(group.copy) || filled(group.paragraphs))) return true
  if (!groups.some((group) => filled(group.title))) return false
  const points = groups.flatMap((group) => lines(group.points))
  if (!points.length) return true
  return points.reduce((total, point) => total + point.length, 0) / points.length > 28
}

export type BrandLogos = (name: string) => ImageRef | undefined

function brandGroups(section: Old, logo: BrandLogos): Fields[] {
  const brand = (name: string): Fields => {
    const picture = logo(name)
    return picture ? { name, logo: picture } : { name }
  }
  const groups = rows(section.groups)
  const chips = lines(section.chips)
  if (groups.some((group) => filled(group.title) && filled(group.points))) {
    return [
      ...(chips.length ? [{ title: '', items: chips.map(brand) }] : []),
      ...groups.map((group) => ({ title: text(group.title), items: lines(group.points).map(brand) })),
    ]
  }
  return [{ title: '', items: unique([...chips, ...groups.flatMap((group) => lines(group.points))]).map(brand) }]
}

function withoutKeys(section: Old, names: string[]): Old {
  return Object.fromEntries(Object.entries(section).filter(([name]) => !names.includes(name))) as Old
}

function toProcess(section: Old): Old {
  const { lead, steps } = splitProcess(lines(section.paragraphs))
  return { ...section, layout: 'process', paragraphs: lead, ...(steps.length ? { steps } : {}) }
}

function toEcosystem(section: Old, logo: BrandLogos): Old {
  return { ...withoutKeys(section, ['chips', 'groups']), layout: 'ecosystem', brands: brandGroups(section, logo) }
}

function plainList(items: Fields[]): boolean {
  return items.every((item) => !filled(item.copy) && !filled(item.href) && !item.image)
}

/** The layout a block of a service used to get. */
function partLayout(section: Old, family: WorkFamily, logo: BrandLogos): Old {
  const items = rows(section.items)
  if (items.length) {
    if (family === 'tso' || items.some((item) => item.image)) return { ...section, layout: 'photo-cards' }
    return { ...section, layout: plainList(items) ? 'bullets' : 'cards' }
  }
  if (filled(section.points)) return { ...section, layout: 'text' }
  if (filled(section.partner) && filled(section.paragraphs)) return { ...section, layout: 'partner' }
  if (section.title === PROCESS_TITLE && filled(section.paragraphs)) return toProcess(section)
  if (section.title === SCOPE_TITLE && filled(section.paragraphs)) return { ...section, layout: 'scope' }
  if (wasEcosystem(section)) return toEcosystem(section, logo)
  const groups = rows(section.groups)
  if (groups.length && !filled(section.paragraphs)) {
    return wereGroupCards(groups) ? { ...section, layout: 'groups' } : toEcosystem(section, logo)
  }
  return { ...section, layout: 'text' }
}

/** The layout a block of an overview used to get. */
function blockLayout(section: Old, family: WorkFamily, page: string, logo: BrandLogos): Old {
  // More than four steps did not fit across the page and were drawn downwards.
  if (filled(section.steps)) return { ...section, layout: (section.steps as unknown[]).length > 4 ? 'steps-down' : 'steps' }
  if (filled(section.why)) return { ...section, layout: family === 'tso' || page === 'hardware' ? 'reasons' : 'reasons-light' }
  const items = rows(section.items)
  if (items.length) {
    if (items.some((item) => filled(item.href) || item.image)) return { ...section, layout: 'photo-cards' }
    return { ...section, layout: family === 'ict' && plainList(items) ? 'bullets' : 'cards' }
  }
  if (section.title === PROCESS_TITLE && filled(section.paragraphs)) return toProcess(section)
  if (section.title === SCOPE_TITLE && filled(section.paragraphs)) return { ...section, layout: 'scope' }
  if (wasEcosystem(section)) return toEcosystem(section, logo)
  return { ...section, layout: 'text' }
}

/** A block that used to belong to the service opened by the section before it. */
function wasServicePart(section: Old): boolean {
  if (section.type === 'work-cta') return !filled(section.title)
  return isBlock(section) && !filled(section.id) && !filled(section.steps) && !filled(section.why) && !filled(section.chips) && !wasEcosystem(section)
}

function toPreview(section: Old): Old {
  const link = (section.link ?? { label: '', to: '' }) as { label: string; to: string }
  return {
    uid: section.uid,
    type: 'work-preview',
    service: '',
    // The website used to find a service line's preview by the end of its link.
    line: link.to.split('#')[0].replace(/\/+$/, '').split('/').pop() ?? '',
    title: text(section.title),
    paragraphs: lines(section.paragraphs),
    chips: lines(section.chips),
    link,
  }
}

/** Whether these sections were saved before pages carried their structure explicitly. */
export function needsUpgrade(sections: Section[]): boolean {
  return (sections as Old[]).some((section) => section.type !== 'work-hero' && section.service === undefined)
}

/**
 * Write down, for every section saved without it, where it belongs and how it is laid out.
 * `page` is the id of the page (`rollout`, `hardware`…), `logo` finds the logo a brand name used to be drawn with.
 */
export function upgradeWork(sections: Section[], family: WorkFamily, page: string, logo: BrandLogos): Section[] {
  if (!needsUpgrade(sections)) return sections

  let owner = ''
  const upgraded = (sections as Old[]).map((section): Old => {
    if (section.type === 'work-hero') return section
    if (isBlock(section) && filled(section.id)) owner = text(section.id)
    if (section.service !== undefined) return section
    if (wasOffer(section)) return toPreview(section)

    const lead = isBlock(section) && filled(section.id)
    const next: Old = { ...section, service: owner }
    if (section.type === 'work-cta') {
      // The closing button of a service was drawn with a fixed label, whatever was stored.
      return owner ? { ...next, join: false, label: SERVICE_CTA_LABEL } : { ...next, join: false }
    }
    if (section.type === 'work-partners') return { ...next, join: false }
    if (!isBlock(section)) return next
    if (lead) return { ...next, layout: 'text' }
    return owner ? partLayout(next, family, logo) : blockLayout(next, family, page, logo)
  })

  // A logo strip straight after ICT's reasons, and a call to action straight after the others', shared their band.
  const overview = upgraded.filter((section) => section.type !== 'work-hero' && section.service === '')
  const fresh = new Set((sections as Old[]).filter((section) => section.service === undefined).map((section) => section.uid))
  overview.forEach((section, index) => {
    const above = overview[index - 1]
    if (!above || !fresh.has(section.uid) || !isBlock(above)) return
    if (section.type === 'work-partners' && wasIctReasons(above)) section.join = true
    if (section.type === 'work-cta' && wasReasons(above) && !wasIctReasons(above)) section.join = true
  })

  return upgraded
}

/** Whether a service's block is one the old rules would have drawn under that service at all. */
export const legacy = { wasServicePart, wasOffer }
