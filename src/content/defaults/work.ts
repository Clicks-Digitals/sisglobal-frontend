import { asset } from '@/content/images'
import { hcmHeroes, hcmServiceFallback, hcmServicePhotos, ictPageHeroes, unitHero } from '@/content/stock'
import type { Doc, ImageRef, Section, SeedDocument } from '@/content/types'
import { cardPhotoKey, picturedBlocks } from '@/content/workRules'
import { upgradeWork, type WorkFamily } from '@/content/workUpgrade'
import { brandLogo, brandLogoTable } from '@/data/brandLogos'
import { hcmSections, type HcmSection, type HcmSectionId } from '@/data/hcmPages'
import { ictPhoto } from '@/data/ictImages'
import { ictSections, type IctSection, type IctSectionId } from '@/data/ictPages'
import { tsoPhoto } from '@/data/tsoImages'
import { tsoSections, type TsoBlock, type TsoSection, type TsoSectionId } from '@/data/tsoPages'

/*
 * The built-in What We Do pages as documents. The wording lives in
 * src/data (tsoPages, ictPages, hcmPages); this only gives every part of a page
 * a stable id so the CMS can edit it.
 */

const tsoHeroCta: Record<TsoSectionId, string> = {
  overview: 'Talk to Our TSO Team',
  rollout: 'Talk to Our Rollout Team',
  'managed-services': 'Talk to Our Managed Services Team',
  'design-optimization': 'Talk to Our Design Team',
  'logistics-support': 'Talk to Our Logistics Team',
}

const hcmHeroCta: Record<HcmSectionId, string> = {
  overview: 'Talk to Our HCM Team',
  'search-selection': 'Talk to Our Search Team',
  'hcm-services': 'Talk to Our HCM Services Team',
  'my-idarat': 'Talk to Our MY Idarat Team',
}

const ictHeroCta: Record<IctSectionId, string> = {
  overview: 'Talk to Our ICT Team',
  'solutions-services': 'Talk to Our ICT Team',
  'products-supply': 'Talk to Our ICT Team',
  'how-we-deliver': 'Talk to Our ICT Team',
  connectivity: 'Talk to Our Connectivity Team',
  'data-centers': 'Talk to Our Data Centers Team',
  'smart-cities': 'Talk to Our Smart Cities Team',
  'intelligent-ops': 'Talk to Our Operations Team',
  audiovisual: 'Talk to Our Audiovisual Team',
  'physical-security': 'Talk to Our Physical Security Team',
  hardware: 'Talk to Our Hardware Team',
  printing: 'Talk to Our Printing Team',
  software: 'Talk to Our Software Team',
}

/** `photo` is the stock picture of a card, given for the blocks whose cards the page draws with pictures. */
function blockSection(block: TsoBlock, index: number, photo?: (key: string) => string): Section {
  const uid = block.type === 'section' && block.id ? block.id : `b${index + 1}`
  if (block.type !== 'section') return { ...block, uid, type: `work-${block.type}` }

  const { groups, partner, items, ...rest } = block
  return {
    ...rest,
    ...(items
      ? { items: photo ? items.map((item) => ({ ...item, image: asset(photo(cardPhotoKey(item))) })) : items }
      : {}),
    ...(groups
      ? { groups: groups.map(({ image, ...group }) => (image ? { ...group, image: asset(image) } : group)) }
      : {}),
    ...(partner
      ? { partner: [{ name: partner.name, logo: asset(partner.logo, partner.name), badge: asset(partner.badge, partner.badgeAlt) }] }
      : {}),
    uid,
    type: 'work-section',
  }
}

/** How a business's pages draw their pictures: its header picture, its stock card pictures, and whether cards inside a service get one. */
type Look = { family: WorkFamily; hero: string; photo: (key: string) => string; photoCards: boolean }

const tsoLook: Look = { family: 'tso', hero: unitHero.tso, photo: tsoPhoto, photoCards: true }
const ictLook: Look = { family: 'ict', hero: unitHero.ict, photo: ictPhoto, photoCards: false }

function ictHeroFor(pageId: string) {
  return ictPageHeroes[pageId] ?? unitHero.ict
}

/** The logo a brand name is drawn with, as a picture the content can hold. */
export function brandRef(name: string): ImageRef | undefined {
  const logo = brandLogo(name)
  return logo ? asset(logo, name) : undefined
}

/** The logos by brand name, as pictures the content can hold. The API uses it to upgrade stored content the same way. */
export function brandLogoAssets(): Record<string, string> {
  return Object.fromEntries(
    Object.entries(brandLogoTable())
      .filter(([, url]) => url)
      .map(([name, url]) => [name, (asset(url) as { asset: string }).asset]),
  )
}

/*
 * The wording files describe a page as a run of blocks. Each block is given a stable id, and then its
 * place on the page and its layout are written into it, so nothing is left to be worked out from the wording.
 */
function workDocument(page: TsoSection | IctSection, cta: string, look: Look): Doc {
  const pictured = picturedBlocks(page.blocks, look.photoCards)
  return {
    sections: upgradeWork([
      {
        uid: 'hero',
        type: 'work-hero',
        nav: page.nav,
        eyebrow: page.eyebrow,
        title: page.title,
        lead: page.lead,
        cta,
        image: asset(look.family === 'ict' ? ictHeroFor(page.id) : look.hero),
      } as Section,
      ...page.blocks.map((block, index) => blockSection(block, index, pictured.has(index) ? look.photo : undefined)),
    ], look.family, page.id, brandRef),
  }
}

/**
 * How a list of the built-in HCM pages is laid out. Used once, to write the layout into the
 * content that ships with the website; from then on the stored layout is all that counts.
 */
export function hcmGroupStyle(pageId: string, title: string, count = 0): 'cards' | 'steps' | 'stack' | 'grid' {
  if (pageId === 'hcm-services' && title === 'Our HCM Services') return 'cards'
  if (title.startsWith('How We')) return 'steps'
  return count === 6 ? 'grid' : 'stack'
}

export const hcmHeadings = {
  why: 'Why Idarat HCM?',
  trust: 'Trusted by Leading Organizations',
  models: 'Flexible HCM, Built Around Your Business',
}

function hcmDocument(page: HcmSection): Doc {
  const sections: Record<string, unknown>[] = [
    {
      uid: 'hero',
      type: 'hcm-hero',
      nav: page.nav,
      eyebrow: page.eyebrow,
      title: page.title,
      lead: page.lead,
      cta: hcmHeroCta[page.id],
      image: asset(hcmHeroes[page.id] ?? unitHero.hcm),
    },
    { uid: 'intro', type: 'hcm-intro', paragraphs: page.body },
  ]
  if (page.glance) sections.push({ uid: 'glance', type: 'hcm-glance', items: page.glance })
  if (page.why) sections.push({ uid: 'why', type: 'hcm-why', title: hcmHeadings.why, items: page.why })
  if (page.id === 'overview') sections.push({ uid: 'trust', type: 'hcm-trust', title: hcmHeadings.trust })
  if (page.industries) sections.push({ uid: 'industries', type: 'hcm-industries', ...page.industries })
  page.groups?.forEach((group, index) => {
    const style = hcmGroupStyle(page.id, group.title, group.items.length)
    sections.push({
      uid: `group-${index + 1}`,
      type: 'hcm-group',
      style,
      title: group.title,
      // Only a list laid out as cards shows pictures.
      items:
        style === 'cards'
          ? group.items.map((item) => ({ ...item, image: asset(hcmServicePhotos[item.title] ?? hcmServiceFallback) }))
          : group.items,
    })
  })
  if (page.models) {
    sections.push({
      uid: 'models',
      type: 'hcm-models',
      title: hcmHeadings.models,
      ...(page.modelsIntro ? { intro: page.modelsIntro } : {}),
      items: page.models,
    })
  }
  if (page.download) {
    sections.push({ uid: 'download', type: 'hcm-download', image: asset(unitHero.hcm), text: page.download })
  }
  if (page.close) sections.push({ uid: 'close', type: 'hcm-close', ...page.close })
  return { sections: sections as Section[] }
}

export const workDocuments: SeedDocument[] = [
  ...Object.values(hcmSections).map((page) => ({
    key: `hcm-${page.id}`,
    type: 'hcm',
    title: `Idarat HCM: ${page.nav}`,
    content: hcmDocument(page),
  })),
  ...Object.values(tsoSections).map((page) => ({
    key: `tso-${page.id}`,
    type: 'work',
    title: `Idarat TSO: ${page.nav}`,
    content: workDocument(page, tsoHeroCta[page.id], tsoLook),
  })),
  ...Object.values(ictSections).map((page) => ({
    key: `ict-${page.id}`,
    type: 'work',
    title: `Identiti ICT: ${page.nav}`,
    content: workDocument(page, ictHeroCta[page.id], ictLook),
  })),
]
