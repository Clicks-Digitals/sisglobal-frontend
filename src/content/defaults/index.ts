import type { SeedDocument } from '@/content/types'

import { aboutDocument } from './about'
import { insightsDocument, vacanciesDocument } from './collections'
import { contactDocument } from './contact'
import { homeDocument } from './home'
import { industriesDocument } from './industries'
import { workDocuments } from './work'

/**
 * The content that ships with the website. It is what visitors see until a page
 * is published from the CMS, and what the CMS starts from.
 */
export const seedDocuments: SeedDocument[] = [
  { key: 'home', type: 'home', title: 'Home', content: homeDocument },
  { key: 'about', type: 'about', title: 'About Us', content: aboutDocument },
  ...workDocuments,
  { key: 'industries', type: 'industries', title: 'Industries', content: industriesDocument },
  { key: 'insights', type: 'insights', title: 'Insights', content: insightsDocument },
  { key: 'vacancies', type: 'vacancies', title: 'Vacancies', content: vacanciesDocument },
  { key: 'contact', type: 'contact', title: 'Contact Us', content: contactDocument },
]

export const defaultDocuments = Object.fromEntries(seedDocuments.map((document) => [document.key, document.content]))
