import type { DocType, SectionType } from '@/content/types'

import { collectionSections } from './collections'
import { commonAddable, commonSections } from './common'
import { homeRequired, homeSections } from './home'
import { hcmSections, industrySections, workAddable, workAllowed, workSections } from './work'

/*
 * The section types of the website and the fields of each one.
 *
 * This is the single description both sides work from: the API checks saved
 * content against it, and the CMS draws its editing forms from it. When a
 * component gains or loses a field, change it here and run `npm run cms:export`.
 */

export const sectionTypes: Record<string, SectionType> = {
  ...commonSections,
  ...homeSections,
  ...collectionSections,
  ...workSections,
  ...hcmSections,
  ...industrySections,
}

export const docTypes: Record<string, DocType> = {
  home: { label: 'Home page', allow: [...homeRequired, ...commonAddable], require: homeRequired, first: 'home-hero' },
  about: { label: 'About page', allow: ['hero', ...commonAddable], require: ['hero'], first: 'hero' },
  contact: { label: 'Contact page', allow: ['hero', 'contact', ...commonAddable], require: ['hero', 'contact'], first: 'hero' },
  insights: { label: 'Insights', allow: ['insight-list', 'insight'] },
  vacancies: { label: 'Vacancies', allow: ['vacancy-list', 'vacancy'], require: ['vacancy-list'] },
  hcm: {
    label: 'Idarat HCM page',
    allow: Object.keys(hcmSections),
    require: ['hcm-hero', 'hcm-intro'],
    first: 'hcm-hero',
    // These pages have a set design: the website draws each kind of section in this order, wherever it
    // is stored. The editor keeps sections in the same order, so what it shows is what visitors see.
    order: ['hcm-hero', 'hcm-intro', 'hcm-glance', 'hcm-why', 'hcm-trust', 'hcm-industries', 'hcm-group', 'hcm-models', 'hcm-download', 'hcm-close'],
  },
  work: { label: 'Idarat TSO or Identiti ICT page', allow: workAllowed, require: ['work-hero'], first: 'work-hero' },
  industries: { label: 'Industries', allow: ['industry-list', 'industry'], require: ['industry-list'] },
}

export { commonAddable, workAddable }
