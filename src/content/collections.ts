import { useMemo } from 'react'

import heroNetworkImage from '@/assets/sis-global-network-hero.png'
import { defaultDocuments } from '@/content/defaults'
import { insightStock } from '@/content/stock'
import { useDoc, useImageUrl, useIsHidden } from '@/content/store'
import type { Doc, ImageRef } from '@/content/types'
import { industryImages } from '@/data/industryImages'
import type { IndustryGroup, IndustryItem, IndustryPageContent, IndustrySupport } from '@/data/industryPages'
import type { Insight, InsightImage, InsightKind } from '@/data/insights'
import type { Vacancy, VacancyUnit } from '@/data/vacancies'

/*
 * Insights and vacancies, read from their documents. Every page that shows an
 * entry reads it from here, so an edit to an entry appears everywhere at once.
 */

export type InsightEntry = {
  uid: string
  type: 'insight'
  slug: string
  kind: InsightKind
  unit: string
  topic: string
  title: string
  excerpt: string
  date: string
  read: string
  image: InsightImage
  photo?: ImageRef | null
  body: string[]
}

/** The header and introduction of one of the Insights list pages. */
export type InsightList = {
  uid: string
  type: 'insight-list'
  kind: InsightKind
  label: string
  title: string
  lead: string
  focus: string
  intro: string
  ctaTitle: string
  ctaAction: string
  image: ImageRef | null
}

export type InsightsSection = InsightEntry | InsightList

/** An insight as the pages use it, with the address of its picture worked out. */
export type InsightItem = Insight & { uid: string; picture: string; pictureAlt: string }

export function useInsights() {
  const { sections } = useDoc<InsightsSection>('insights')
  const imageUrl = useImageUrl()
  const isHidden = useIsHidden()

  return useMemo(() => {
    const list: InsightItem[] = sections.flatMap((section) =>
      section.type === 'insight' && !isHidden(`/insights/${section.slug}`)
        ? [
            {
              uid: section.uid,
              id: section.slug,
              kind: section.kind,
              unit: section.unit,
              topic: section.topic,
              title: section.title,
              excerpt: section.excerpt,
              date: section.date,
              read: section.read,
              image: section.image,
              body: section.body,
              picture: imageUrl(section.photo) ?? insightStock[section.image] ?? insightStock.network,
              pictureAlt: section.photo?.alt ?? '',
            },
          ]
        : [],
    )
    const lists = sections.filter((section): section is InsightList => section.type === 'insight-list')
    const builtIn = (defaultDocuments.insights as Doc<InsightsSection>).sections.filter(
      (section): section is InsightList => section.type === 'insight-list',
    )

    return {
      list,
      byKind: (kind: InsightKind) => list.filter((item) => item.kind === kind),
      get: (id: string) => list.find((item) => item.id === id),
      related: (insight: Insight, count = 3) =>
        list.filter((item) => item.id !== insight.id && item.kind === insight.kind).slice(0, count),
      /** The list page copy for a kind. */
      listFor: (kind: InsightKind) =>
        (lists.find((item) => item.kind === kind) ?? builtIn.find((item) => item.kind === kind)) as InsightList,
    }
  }, [sections, imageUrl, isHidden])
}

export type IndustryEntry = {
  uid: string
  type: 'industry'
  slug: string
  title: string
  copy: string
  cardCta: string
  photo?: ImageRef | null
  lead: string
  overview: string
  challengesTitle: string
  challengeGroups: IndustryGroup[]
  supportTitle: string
  support: IndustrySupport[]
  notes?: IndustryItem[]
  faqs: { q: string; a: string }[]
  related: string[]
  cta: string
}

/** The header and the fixed texts of the Industries page. */
export type IndustryList = {
  uid: string
  type: 'industry-list'
  eyebrow: string
  title: string
  lead: string
  intro: string
  storiesHeading: string
  storiesLink: string
  ctaTitle: string
  ctaCopy: string
  ctaAction: string
  image: ImageRef | null
}

/** Everything on one industry's page, with its related industries looked up. */
export type IndustryView = Omit<IndustryPageContent, 'related'> & { related: IndustryCard[] }

/** An industry as its card shows it. */
export type IndustryCard = { uid: string; slug: string; title: string; copy: string; cta: string; picture: string; pictureAlt: string }

export function useIndustries() {
  const { sections } = useDoc<IndustryEntry | IndustryList>('industries')
  const imageUrl = useImageUrl()
  const isHidden = useIsHidden()

  return useMemo(() => {
    const entries = sections.filter(
      (section): section is IndustryEntry =>
        section.type === 'industry' && !isHidden(`/what-we-do/industries/${section.slug}`),
    )
    const list: IndustryCard[] = entries.map((entry) => ({
      uid: entry.uid,
      slug: entry.slug,
      title: entry.title,
      copy: entry.copy,
      cta: entry.cardCta,
      picture: imageUrl(entry.photo) ?? industryImages[entry.slug] ?? heroNetworkImage,
      pictureAlt: entry.photo?.alt ?? '',
    }))
    const builtIn = (defaultDocuments.industries as Doc<IndustryEntry | IndustryList>).sections[0] as IndustryList
    const page = sections.find((section): section is IndustryList => section.type === 'industry-list') ?? builtIn

    // Related industries are kept by id, so a renamed industry is still found. Content saved
    // before that named them by address; each is shown once, and never the industry itself.
    const relatedCards = (entry: IndustryEntry): IndustryCard[] => {
      const cards = (entry.related ?? []).flatMap((id) => {
        const card = list.find((item) => item.uid === id) ?? list.find((item) => item.slug === id)
        return card && card.uid !== entry.uid ? [card] : []
      })
      return cards.filter((card, index) => cards.indexOf(card) === index)
    }

    return {
      /** The Industries page's own texts, and its header picture. */
      page,
      heroImage: imageUrl(page.image) ?? heroNetworkImage,
      list,
      card: (slug: string) => list.find((item) => item.slug === slug),
      /** Everything on one industry's page. */
      get: (slug: string): IndustryView | undefined => {
        const entry = entries.find((item) => item.slug === slug)
        if (!entry) return undefined
        return {
          slug: entry.slug,
          intro: [entry.lead, entry.overview],
          challengesTitle: entry.challengesTitle,
          challengeGroups: entry.challengeGroups.map((group) =>
            group.heading?.trim() ? group : { items: group.items },
          ),
          supportTitle: entry.supportTitle,
          support: entry.support,
          ...(entry.notes?.length ? { notes: entry.notes } : {}),
          faqs: entry.faqs,
          related: relatedCards(entry),
          cta: entry.cta,
        }
      },
    }
  }, [sections, imageUrl, isHidden])
}

export type VacancyEntry = {
  uid: string
  type: 'vacancy'
  slug: string
  title: string
  unit: VacancyUnit
  location: string
  city: string
  /** Employment type. Named `kind` because `type` is the section's own type. */
  kind: string
  posted: string
  summary: string
  overview: string
  responsibilities: string[]
  requirements: string[]
}

/** The header of the Career page. */
export type VacancyList = {
  uid: string
  type: 'vacancy-list'
  eyebrow: string
  title: string
  lead: string
  image: ImageRef | null
}

export type VacanciesSection = VacancyEntry | VacancyList

/** A vacancy as the pages use it. */
export type VacancyItem = Vacancy & { uid: string }

export function useVacancies() {
  const { sections } = useDoc<VacanciesSection>('vacancies')
  const imageUrl = useImageUrl()
  const isHidden = useIsHidden()

  return useMemo(() => {
    const builtIn = (defaultDocuments.vacancies as Doc<VacanciesSection>).sections[0] as VacancyList
    const page = sections.find((section): section is VacancyList => section.type === 'vacancy-list') ?? builtIn
    const list: VacancyItem[] = sections.flatMap((section) =>
      section.type === 'vacancy' && !isHidden(`/vacancies/${section.slug}`)
        ? [
            {
              uid: section.uid,
              id: section.slug,
              title: section.title,
              unit: section.unit,
              location: section.location,
              city: section.city,
              type: section.kind as Vacancy['type'],
              posted: section.posted,
              summary: section.summary,
              overview: section.overview,
              responsibilities: section.responsibilities,
              requirements: section.requirements,
            },
          ]
        : [],
    )
    return {
      /** The Career page's header texts, and its header picture. */
      page,
      heroImage: imageUrl(page.image) ?? heroNetworkImage,
      list,
      locations: [...new Set(list.map((vacancy) => vacancy.location))],
      get: (id: string) => list.find((vacancy) => vacancy.id === id),
    }
  }, [sections, imageUrl, isHidden])
}
