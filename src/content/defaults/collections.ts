import heroNetworkImage from '@/assets/sis-global-network-hero.png'
import storyNovotel from '@/assets/stories/novotel.jpg'
import storySamref from '@/assets/stories/samref.jpg'
import storySheraton from '@/assets/stories/sheraton.jpg'
import type { InsightsSection, VacanciesSection, VacancyEntry } from '@/content/collections'
import { asset } from '@/content/images'
import { insightStock } from '@/content/stock'
import type { Doc } from '@/content/types'
import { insightKinds, insights } from '@/data/insights'
import type { InsightKind } from '@/data/insights'
import { vacancies } from '@/data/vacancies'

/* The collections as they ship with the website, before anything is edited in the CMS. */

const listCopy: Record<InsightKind, { title: string; lead: string; focus: string }> = {
  article: {
    title: 'Articles from the SIS Global team',
    lead: 'Perspectives on people, field operations and the technology that keeps organisations moving.',
    focus: 'Editorial',
  },
  news: {
    title: 'News and updates from SIS Global',
    lead: 'Company announcements, certifications and service news from across the group.',
    focus: 'Updates',
  },
  story: {
    title: 'Success stories from live programmes',
    lead: 'How people, field operations and technology come together on the ground.',
    focus: 'Delivery',
  },
}

export const insightsDocument: Doc<InsightsSection> = {
  sections: [
    ...insightKinds.map(
      (kind): InsightsSection => ({
        uid: `list-${kind.id}`,
        type: 'insight-list',
        kind: kind.id,
        label: kind.label,
        ...listCopy[kind.id],
        intro: kind.intro,
        ctaTitle: 'Discuss your project with SIS Global',
        ctaAction: 'Contact Us',
        image: asset(heroNetworkImage),
      }),
    ),
    ...insights.map(
      ({ id, ...insight }): InsightsSection => ({
        uid: id,
        type: 'insight',
        slug: id,
        ...insight,
        photo: asset(
          id === 'telecom-site-delivery'
            ? storySheraton
            : id === 'workforce-for-public-services'
              ? storySamref
              : id === 'enterprise-ict-refresh'
                ? storyNovotel
                : insightStock[insight.image],
        ),
        body: [...insight.body],
      }),
    ),
  ],
}

export const vacanciesDocument: Doc<VacanciesSection> = {
  sections: [
    {
      uid: 'list',
      type: 'vacancy-list',
      eyebrow: 'Careers',
      title: 'Find your next role at SIS Global',
      lead: 'Search open vacancies by job title or keyword, then filter by the office location that works for you.',
      image: asset(heroNetworkImage),
    },
    ...vacancies.map(
      ({ id, type, ...vacancy }): VacancyEntry => ({
        uid: id,
        type: 'vacancy',
        slug: id,
        ...vacancy,
        kind: type,
        responsibilities: [...vacancy.responsibilities],
        requirements: [...vacancy.requirements],
      }),
    ),
  ],
}
