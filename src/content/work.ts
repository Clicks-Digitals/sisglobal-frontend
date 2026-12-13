import { useMemo } from 'react'

import { brandRef } from '@/content/defaults/work'
import { useDocLookup, useImageUrl } from '@/content/store'
import type { ImageRef, Section } from '@/content/types'
import { upgradeWork, type WorkFamily } from '@/content/workUpgrade'
import { hcmSections, type HcmItem, type HcmSection, type HcmSectionId } from '@/data/hcmPages'
import { ictInnerNav, ictSections, type IctSectionId } from '@/data/ictPages'
import { tsoSections, type TsoSectionId } from '@/data/tsoPages'

/*
 * The What We Do pages, read from their documents and handed to the page
 * components in the shape they draw.
 */

type Fields = Record<string, unknown>
type Url = (ref: ImageRef | null | undefined) => string | undefined

export type WorkLayout =
  | 'text'
  | 'cards'
  | 'photo-cards'
  | 'bullets'
  | 'steps'
  | 'steps-down'
  | 'process'
  | 'reasons'
  | 'reasons-light'
  | 'groups'
  | 'ecosystem'
  | 'scope'
  | 'partner'

/** What every block carries: its own id, and the part of the page it belongs to ('' is the overview). */
type Placed = { uid: string; service: string }

export type WorkLine = { title: string; copy: string; cta?: string; href?: string; image?: string; imageAlt?: string }
export type WorkStep = { title: string; copy: string }
export type WorkBrand = { name: string; logo?: string; logoAlt?: string }
export type WorkBrandGroup = { title: string; items: WorkBrand[] }
export type WorkGroup = { title: string; copy?: string; paragraphs?: string[]; points?: string[]; image?: string; imageAlt?: string }
export type WorkPartner = { name: string; logo: string; logoAlt: string; badge: string; badgeAlt: string }
export type WorkLink = { label: string; to: string }

export type SectionBlock = Placed & {
  type: 'section'
  layout: WorkLayout
  /** Set on the block that opens a service: the service's id, as used in the page address. */
  id?: string
  anchor?: string
  title: string
  paragraphs?: string[]
  chips?: string[]
  brands?: WorkBrandGroup[]
  steps?: WorkStep[]
  why?: WorkLine[]
  items?: WorkLine[]
  points?: string[]
  groups?: WorkGroup[]
  partner?: WorkPartner
  note?: string
  cta?: string
  link?: WorkLink
}

export type ProseBlock = Placed & { type: 'prose'; paragraphs: string[] }
export type StatsBlock = Placed & { type: 'stats'; title: string; items: { value: string; label: string }[] }
export type CertsBlock = Placed & { type: 'certs'; title: string }
/** `join`: drawn inside the band of the block above it. */
export type PartnersBlock = Placed & { type: 'partners'; title: string; anchor?: string; join: boolean }
export type CtaBlock = Placed & { type: 'cta'; title?: string; copy?: string; label: string; join: boolean }
/** A service line's introduction on the overview page, found by the id of the line. */
export type PreviewBlock = Placed & { type: 'preview'; line: string; title: string; paragraphs: string[]; chips: string[]; link?: WorkLink }

export type WorkBlock = ProseBlock | StatsBlock | CertsBlock | PartnersBlock | CtaBlock | PreviewBlock | SectionBlock

/** A TSO or ICT page: its header and its blocks. */
export type WorkPage<Id extends string = string> = {
  id: Id
  nav: string
  eyebrow: string
  title: string
  lead: string
  /** The label of the button in the header. */
  cta: string
  image?: string
  blocks: WorkBlock[]
}
export type TsoPage = WorkPage<TsoSectionId>
export type IctPage = WorkPage<IctSectionId>

export type HcmGroupStyle = 'cards' | 'steps' | 'stack' | 'grid'

/** An entry of an HCM list, with the picture it shows when the list is laid out as cards. */
export type HcmCard = HcmItem & { image?: string; imageAlt?: string }

/** An HCM page, with the headings, labels and pictures the CMS can change. */
export type HcmPage = Omit<HcmSection, 'groups'> & {
  cta: string
  image?: string
  whyTitle?: string
  trustTitle?: string
  modelsTitle?: string
  downloadImage?: string
  downloadImageAlt?: string
  groups?: { uid: string; title: string; items: HcmCard[]; style: HcmGroupStyle }[]
}

function filled(value: unknown): boolean {
  if (value === null || value === undefined) return false
  if (typeof value === 'string') return value.trim() !== ''
  if (Array.isArray(value)) return value.length > 0
  return true
}

/** Leaves out optional parts that are empty, so the page does not draw an empty box for them. */
function without(fields: Fields, optional: string[]): Fields {
  return Object.fromEntries(Object.entries(fields).filter(([name, value]) => !optional.includes(name) || filled(value)))
}

const lineOptional = ['cta', 'href']
const sectionOptional = ['id', 'anchor', 'paragraphs', 'chips', 'steps', 'why', 'items', 'points', 'note', 'cta']
const layouts: WorkLayout[] = ['text', 'cards', 'photo-cards', 'bullets', 'steps', 'steps-down', 'process', 'reasons', 'reasons-light', 'groups', 'ecosystem', 'scope', 'partner']

/** A picture as the address to load it from and its description. A picture left without one is decorative. */
function picture(image: ImageRef | null | undefined, url: Url): { image?: string; imageAlt?: string } {
  const address = url(image)
  if (!address) return {}
  return image?.alt ? { image: address, imageAlt: image.alt } : { image: address }
}

function lines(value: unknown, url: Url): unknown {
  if (!Array.isArray(value)) return value
  return value.map((line) => {
    const { image, ...rest } = line as Fields & { image?: ImageRef | null }
    return { ...without(rest, lineOptional), ...picture(image, url) }
  })
}

function toBlock(section: Section, url: Url): WorkBlock {
  const { type, ...rest } = section as Section & Fields
  const kind = type.replace(/^work-/, '')
  const service = typeof rest.service === 'string' ? rest.service : ''
  if (kind === 'cta') return { ...without(rest, ['title', 'copy']), service, join: rest.join === true, type: 'cta' } as CtaBlock
  if (kind === 'partners') return { ...without(rest, ['anchor']), service, join: rest.join === true, type: 'partners' } as PartnersBlock
  if (kind === 'preview') {
    const { link, ...preview } = rest as Fields & { link?: WorkLink }
    return {
      ...preview,
      service,
      type: 'preview',
      paragraphs: (preview.paragraphs as string[] | undefined) ?? [],
      chips: (preview.chips as string[] | undefined) ?? [],
      ...(link?.label.trim() ? { link } : {}),
    } as PreviewBlock
  }
  if (kind !== 'section') return { ...rest, service, type: kind } as WorkBlock

  const { groups, partner, link, brands, layout, ...plain } = rest as Fields & {
    groups?: (Fields & { image?: ImageRef | null })[]
    partner?: { name: string; logo: ImageRef | null; badge: ImageRef | null }[]
    link?: WorkLink
    brands?: { title?: string; items?: { name: string; logo?: ImageRef | null }[] }[]
    layout?: string
  }
  const block: Fields = {
    ...without(plain, sectionOptional),
    service,
    layout: layouts.includes(layout as WorkLayout) ? layout : 'text',
    type: 'section',
  }
  if (block.why) block.why = lines(block.why, url)
  if (block.items) block.items = lines(block.items, url)
  if (groups?.length) {
    block.groups = groups.map(({ image, ...group }) => ({ ...without(group, ['copy', 'paragraphs', 'points']), ...picture(image, url) }))
  }
  const shown = (brands ?? [])
    .map((group) => ({
      title: group.title ?? '',
      items: (group.items ?? [])
        .filter((brand) => brand.name?.trim())
        .map((brand): WorkBrand => {
          const logo = url(brand.logo)
          return logo ? { name: brand.name, logo, logoAlt: brand.logo?.alt || brand.name } : { name: brand.name }
        }),
    }))
    .filter((group) => group.items.length)
  if (shown.length) block.brands = shown
  const badge = partner?.[0]
  const logo = url(badge?.logo)
  const mark = url(badge?.badge)
  if (badge && logo && mark) {
    block.partner = { name: badge.name, logo, logoAlt: badge.logo?.alt || badge.name, badge: mark, badgeAlt: badge.badge?.alt ?? '' }
  }
  if (link?.label.trim()) block.link = link
  return block as SectionBlock
}

type Hero = Section & { nav: string; eyebrow: string; title: string; lead: string; cta: string; image?: ImageRef | null }

function workPage<Id extends string>(id: Id, stored: Section[], url: Url, family: WorkFamily): WorkPage<Id> {
  // Content saved before sections carried their place and layout is read through the same upgrade the API applies.
  const sections = upgradeWork(stored, family, id, brandRef)
  const hero = sections.find((section) => section.type === 'work-hero') as Hero
  const image = url(hero.image)
  return {
    id,
    nav: hero.nav,
    eyebrow: hero.eyebrow,
    title: hero.title,
    lead: hero.lead,
    cta: hero.cta,
    ...(image ? { image } : {}),
    blocks: sections.filter((section) => section.type !== 'work-hero').map((section) => toBlock(section, url)),
  }
}

function hcmPage(id: HcmSectionId, sections: Section[], url: Url): HcmPage {
  const part = <T,>(type: string) => sections.find((section) => section.type === type) as (Section & T) | undefined
  const hero = part<Hero>('hcm-hero') as Hero
  const glance = part<{ items: { value: string; label: string }[] }>('hcm-glance')
  const why = part<{ title: string; items: { title: string; copy: string }[] }>('hcm-why')
  const trust = part<{ title: string }>('hcm-trust')
  const industries = part<{ title: string; copy: string; cta: string }>('hcm-industries')
  const models = part<{ title: string; intro?: string; items: { title: string; copy: string }[] }>('hcm-models')
  const download = part<{ text: string; image?: ImageRef | null }>('hcm-download')
  const close = part<{ title: string; copy: string; cta: string }>('hcm-close')
  const groups = sections.filter((section) => section.type === 'hcm-group') as (Section & {
    title: string
    style?: HcmGroupStyle
    items: (HcmItem & { image?: ImageRef | null })[]
  })[]
  const image = url(hero.image)
  const banner = picture(download?.image, url)

  return {
    id,
    nav: hero.nav,
    eyebrow: hero.eyebrow,
    title: hero.title,
    lead: hero.lead,
    cta: hero.cta,
    ...(image ? { image } : {}),
    body: part<{ paragraphs: string[] }>('hcm-intro')?.paragraphs ?? [],
    ...(glance ? { glance: glance.items } : {}),
    ...(why ? { why: why.items, whyTitle: why.title } : {}),
    ...(trust ? { trustTitle: trust.title } : {}),
    ...(industries ? { industries: { title: industries.title, copy: industries.copy, cta: industries.cta } } : {}),
    ...(groups.length
      ? {
          groups: groups.map((group) => ({
            uid: group.uid,
            title: group.title,
            style: group.style ?? 'stack',
            items: group.items.map(({ image: own, ...item }) => ({ ...without(item, ['scope']), ...picture(own, url) }) as HcmCard),
          })),
        }
      : {}),
    ...(models ? { models: models.items, modelsTitle: models.title } : {}),
    ...(models?.intro?.trim() ? { modelsIntro: models.intro } : {}),
    ...(download?.text.trim() ? { download: download.text } : {}),
    ...(banner.image ? { downloadImage: banner.image } : {}),
    ...(banner.imageAlt ? { downloadImageAlt: banner.imageAlt } : {}),
    ...(close ? { close: { title: close.title, copy: close.copy, cta: close.cta } } : {}),
  }
}

export function useWorkPages() {
  const doc = useDocLookup()
  const url = useImageUrl()

  return useMemo(() => {
    // Each page is worked out once, so the components get the same object on every render.
    const cache = new Map<string, unknown>()
    const once = <T,>(key: string, make: () => T): T => {
      if (!cache.has(key)) cache.set(key, make())
      return cache.get(key) as T
    }
    const sections = (key: string) => doc(key)?.sections ?? []

    const tso = (id: string | null | undefined): TsoPage => {
      const pageId = (id && id in tsoSections ? id : 'overview') as TsoSectionId
      return once(`tso-${pageId}`, () => workPage(pageId, sections(`tso-${pageId}`), url, 'tso'))
    }
    const ict = (id: string | null | undefined): IctPage => {
      const pageId = (id && id in ictSections ? id : 'overview') as IctSectionId
      return once(`ict-${pageId}`, () => workPage(pageId, sections(`ict-${pageId}`), url, 'ict'))
    }
    const hcm = (id: string | null | undefined): HcmPage => {
      const pageId = (id && id in hcmSections ? id : 'overview') as HcmSectionId
      return once(`hcm-${pageId}`, () => hcmPage(pageId, sections(`hcm-${pageId}`), url))
    }

    return {
      tso,
      ict,
      hcm,
      /** Inner pages of an ICT service, titled as on the service's own cards. */
      ictInnerLinks: (parent: IctSectionId): { id: string; label: string }[] => {
        const blocks = ict(parent).blocks
        return (ictInnerNav[parent] ?? [])
          .filter((item) => !item.id.endsWith('-overview'))
          .map((item) => {
            const lead = blocks.find((block) => block.type === 'section' && block.id === item.id)
            return { id: item.id, label: lead?.type === 'section' ? lead.title : item.label }
          })
      },
    }
  }, [doc, url])
}
