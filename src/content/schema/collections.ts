import type { SectionType } from '@/content/types'

import { image, paragraphs, select, strings, text } from './fields'

/*
 * Collections: insights (articles, news, success stories) and vacancies.
 * Each entry is one section of the collection's document, so an edit to an
 * entry shows everywhere the entry appears: its own page, the lists, the home page.
 */

const slug = (example: string) =>
  text('slug', 'Address name', {
    role: 'small',
    required: true,
    slug: true,
    help: `The last part of this entry’s address, as in ${example}. Lowercase letters, numbers and dashes. Changing it breaks links to the old address.`,
  })

export const collectionSections: Record<string, SectionType> = {
  'insight-list': {
    label: 'List page header',
    description: 'The header and introduction of one of the Insights list pages.',
    fixed: true,
    layout: { kind: 'hero' },
    fields: [
      text('kind', 'Kind', { hidden: true }),
      text('label', 'Name of this list', { role: 'eyebrow', required: true, help: 'Shown above the page title and as the heading of the list.' }),
      text('title', 'Page title', { role: 'h1', required: true }),
      text('lead', 'Introduction', { role: 'lead', multiline: true }),
      text('focus', 'Focus (a fact in the header)', { role: 'small' }),
      text('intro', 'Text beside the list heading', { role: 'body', multiline: true }),
      text('ctaTitle', 'Closing heading', { role: 'h2', required: true }),
      text('ctaAction', 'Closing button label', { role: 'button', required: true, help: 'The button opens the contact page.' }),
      image('image', 'Background picture', { ratio: '16 / 4', required: true, decorative: true }),
    ],
  },
  insight: {
    label: 'Insight',
    description: 'An article, a news item or a success story.',
    summary: ['photo', 'title', 'excerpt', 'date', 'slug'],
    detailPath: '/insights/{slug}',
    fields: [
      select('kind', 'Kind', [
        ['article', 'Article'],
        ['news', 'News'],
        ['story', 'Success story'],
      ], { settings: true }),
      select('image', 'Stock picture', [
        ['workforce', 'People at work'],
        ['telecom', 'Telecom site'],
        ['ict', 'ICT infrastructure'],
        ['network', 'Network illustration'],
      ], { hidden: true }),
      image('photo', 'Picture', { ratio: '16 / 9', required: true, help: 'Shown on this entry’s card and at the top of its page.' }),
      text('unit', 'Business', { role: 'eyebrow', required: true, help: 'For example HCM, TSO or ICT.' }),
      text('topic', 'Topic', { role: 'eyebrow', required: true }),
      text('title', 'Title', { role: 'h1', required: true }),
      text('excerpt', 'Summary', { role: 'lead', required: true, multiline: true }),
      text('date', 'Date', { role: 'small', required: true }),
      text('read', 'Reading time', { role: 'small' }),
      paragraphs('body', 'Text', { required: true }),
      slug('/insights/your-title'),
    ],
  },
  'vacancy-list': {
    label: 'Page header',
    description: 'The header of the Career page.',
    fixed: true,
    layout: { kind: 'hero' },
    fields: [
      text('eyebrow', 'Label above the title', { role: 'eyebrow', required: true }),
      text('title', 'Page title', { role: 'h1', required: true }),
      text('lead', 'Introduction', { role: 'lead', multiline: true }),
      image('image', 'Background picture', { ratio: '16 / 4', required: true, decorative: true }),
    ],
  },
  vacancy: {
    label: 'Vacancy',
    description: 'An open position.',
    summary: ['title', 'summary', 'location', 'slug'],
    detailPath: '/vacancies/{slug}',
    fields: [
      select('unit', 'Business', [
        ['Idarat HCM', 'Idarat HCM'],
        ['Idarat TSO', 'Idarat TSO'],
        ['Identiti ICT', 'Identiti ICT'],
      ], { settings: true }),
      text('title', 'Job title', { role: 'h1', required: true }),
      text('summary', 'Summary', { role: 'lead', required: true, multiline: true }),
      text('location', 'Location', { role: 'small', required: true, help: 'City and country, as shown in the list and its filter. For example “Riyadh, KSA”.' }),
      text('city', 'City', {
        role: 'small',
        required: true,
        help: 'Not printed on the page, which shows the location line. Job search services list the vacancy under this city, and a search for it on the Career page finds the vacancy.',
      }),
      text('kind', 'Employment type', { role: 'small', required: true }),
      text('posted', 'Posted', {
        role: 'small',
        required: true,
        date: true,
        help: 'Not printed on the page. Job search services show it as the date the vacancy was posted. Write a month and year (September 2026) or a full date (12 September 2026).',
      }),
      text('overview', 'Overview', { role: 'body', required: true, multiline: true }),
      strings('responsibilities', 'Responsibilities', 'responsibility', { display: 'bullets' }),
      strings('requirements', 'Requirements', 'requirement', { display: 'bullets' }),
      slug('/vacancies/job-title'),
    ],
  },
}
