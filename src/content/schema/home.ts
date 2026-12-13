import type { SectionType } from '@/content/types'

import { image, link, list, logoSets, logosNote, select, text, titleCopy } from './fields'

/* Section types that exist only on the home page. */

const richHelp = { rich: true, multiline: true } as const

export const homeSections: Record<string, SectionType> = {
  'home-hero': {
    label: 'Home header',
    description: 'The opening band, with one headline for each business.',
    layout: { kind: 'hero' },
    note: 'Visitors switch between the three businesses with the tabs at the bottom of the header; each tab shows its own headline.',
    fields: [
      list('units', 'Businesses', 'business', [
        text('key', 'Business', { hidden: true }),
        text('title', 'Headline', { role: 'h1', required: true }),
        text('label', 'Tab name', { role: 'h3', required: true }),
        text('eyebrow', 'Tab description', { role: 'small', required: true }),
      ], { columns: 3, fixed: true, min: 3, max: 3 }),
      text('action', 'Button label', { role: 'button', required: true, help: 'The button scrolls down to the services.' }),
      image('image', 'Background picture', { ratio: '16 / 4', required: true, decorative: true }),
    ],
  },
  'home-about': {
    label: 'Who we are and services',
    description: 'Client logos, an introduction and the three service cards.',
    note: logosNote,
    fields: [
      text('logosTitle', 'Logo strip title', { role: 'small' }),
      select('logos', 'Logo strip', logoSets, { settings: true }),
      text('heading', 'Heading', { role: 'h2', required: true, ...richHelp }),
      text('lead', 'Introduction', { role: 'lead', multiline: true }),
      text('copy', 'Text', { role: 'body', multiline: true }),
      list('cards', 'Service cards', 'card', [
        text('key', 'Business', { hidden: true }),
        image('image', 'Picture', { ratio: '4 / 3', required: true }),
        text('label', 'Small label', { role: 'eyebrow', required: true }),
        text('title', 'Title', { role: 'h3', required: true }),
        text('copy', 'Text', { role: 'body', multiline: true }),
        link('link', 'Card link', { required: true }),
      ], { columns: 3, fixed: true, min: 3, max: 3 }),
    ],
  },
  'home-difference': {
    label: 'What sets us apart',
    description: 'A picture beside points that open one at a time, then a band of industries.',
    note: 'The six industries listed in the band are the Industries pages themselves; their names are edited there.',
    layout: { kind: 'split', columns: [['image'], ['eyebrow', 'heading', 'pillars']] },
    fields: [
      image('image', 'Picture', { ratio: '4 / 3', required: true }),
      text('eyebrow', 'Small label', { role: 'eyebrow' }),
      text('heading', 'Heading', { role: 'h2', required: true, ...richHelp }),
      list('pillars', 'Points', 'point', titleCopy, { display: 'rows', min: 1 }),
      text('industriesTitle', 'Industries heading', { role: 'h2', required: true }),
      link('industriesLink', 'Industries link', { required: true }),
    ],
  },
  'home-stories': {
    label: 'Success stories',
    description: 'An introduction, the three newest success stories and the partner logos.',
    note: 'The stories shown are the newest entries under Insights › Success Stories. Edit them there. The partner logos are part of the website’s code.',
    layout: { kind: 'split', columns: [['eyebrow', 'heading'], ['copy', 'link']] },
    fields: [
      text('eyebrow', 'Small label', { role: 'eyebrow' }),
      text('heading', 'Heading', { role: 'h2', required: true, ...richHelp }),
      text('copy', 'Introduction', { role: 'body', multiline: true }),
      link('link', 'Link to all stories', { required: true }),
      text('featured', 'Tag on the first story', { role: 'small', required: true }),
      text('action', 'Label on each story', { role: 'button', required: true, help: 'Each story card opens that story.' }),
      text('partnersTitle', 'Partner logos title', { role: 'small' }),
    ],
  },
  'home-split': {
    label: 'Two picture links',
    description: 'Two large panels side by side, each a link with a picture behind it.',
    fields: [
      list('panes', 'Panels', 'panel', [
        text('key', 'Section ID', { hidden: true }),
        image('image', 'Picture', { ratio: '16 / 9', required: true }),
        text('eyebrow', 'Small label', { role: 'eyebrow' }),
        text('heading', 'Heading', { role: 'h2', required: true, ...richHelp }),
        text('copy', 'Text', { role: 'body', multiline: true }),
        link('link', 'Button', { required: true }),
      ], { columns: 2, fixed: true, min: 2, max: 2 }),
    ],
  },
}

/** Each of these appears exactly once on the home page: other pages link to the ids inside them. */
export const homeRequired = ['home-hero', 'home-about', 'home-difference', 'home-stories', 'home-split']
