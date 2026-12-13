import type { Field, SectionType } from '@/content/types'

import { image, link, list, paragraphs, refs, select, strings, text, titleCopy, toggle } from './fields'

/* Section types of the What We Do pages: Idarat TSO, Identiti ICT, Idarat HCM and the industries. */

const heroFields: Field[] = [
  text('nav', 'Name in the page menu', { hidden: true }),
  text('eyebrow', 'Small label', { role: 'eyebrow' }),
  text('title', 'Page title', { role: 'h1', required: true }),
  text('lead', 'Introduction', { role: 'lead', multiline: true }),
  text('cta', 'Button label', { role: 'button', required: true, help: 'The button opens the contact page.' }),
  image('image', 'Background picture', { ratio: '16 / 4', required: true, decorative: true }),
]

const heroNote = 'The “Request a Proposal” button is part of the website’s design. Every part of this page shares this header.'

const button = [
  text('cta', 'Button label', { role: 'button', optional: true }),
  text('href', 'Button destination', {
    optional: true,
    help: 'A page on this website such as /what-we-do/ict/connectivity, or #name for a part of this page.',
  }),
]

const reason = [...titleCopy, ...button]

/*
 * How a content block is laid out. The layout is chosen once and stored with the block: nothing about
 * it is worked out from the heading, the wording or which parts happen to be filled in.
 */
export const workLayouts: [string, string][] = [
  ['text', 'Heading beside the text'],
  ['cards', 'Numbered cards under the heading'],
  ['photo-cards', 'Picture cards'],
  ['bullets', 'Bullet list'],
  ['steps', 'Steps across the page'],
  ['steps-down', 'Steps down the page'],
  ['process', 'Introduction with steps down the page'],
  ['reasons', 'Reasons on a dark band'],
  ['reasons-light', 'Reasons on a light band'],
  ['groups', 'Group cards under the heading'],
  ['ecosystem', 'Brand logos beside the heading'],
  ['scope', 'Scope statement'],
  ['partner', 'Partner feature'],
]

const layouts = workLayouts.map(([value]) => value)

/** The part of the block each layout arranges. A block without that part looks the same as “Heading beside the text”. */
const layoutNeeds: Record<string, { field: string; label: string }> = {
  cards: { field: 'items', label: 'cards' },
  'photo-cards': { field: 'items', label: 'cards' },
  bullets: { field: 'items', label: 'cards' },
  steps: { field: 'steps', label: 'steps' },
  'steps-down': { field: 'steps', label: 'steps' },
  process: { field: 'steps', label: 'steps' },
  reasons: { field: 'why', label: 'reasons' },
  'reasons-light': { field: 'why', label: 'reasons' },
  groups: { field: 'groups', label: 'groups' },
  ecosystem: { field: 'brands', label: 'brand logos' },
  partner: { field: 'partner', label: 'partner badge' },
}

const onlyPictureCards = {
  field: 'layout',
  in: ['photo-cards'],
  why: 'Cards carry a picture only in the “Picture cards” layout. Choose it under this block’s settings to add pictures.',
}

const notInBulletList = {
  field: 'layout',
  in: layouts.filter((value) => value !== 'bullets'),
  why: 'A bullet list shows one line per entry. Choose another layout under this block’s settings to give entries a text or a button.',
}

const card = [
  image('image', 'Picture', {
    ratio: '3 / 2',
    optional: true,
    when: onlyPictureCards,
    help: 'Shown at the top of the card. A card left without one gets a stock picture.',
  }),
  text('title', 'Title', { role: 'h3', required: true }),
  text('copy', 'Text', { role: 'body', multiline: true, when: notInBulletList }),
  ...button.map((field) => ({ ...field, when: notInBulletList })),
]

/** Which part of the page a section belongs to: empty for the overview, otherwise the service it sits under. */
const owner = text('service', 'Part of the page', { hidden: true, system: true })

const sectionId = text('anchor', 'Section ID', {
  settings: true,
  unique: true,
  help: 'Links ending in #name use this to jump to the section. Letters, numbers and dashes; each name once per page.',
})

/** Drawn inside the band of the section above it instead of in a band of its own. */
const join = toggle('join', 'Shares the band of the section above', { hidden: true, system: true })

const figures = list('items', 'Figures', 'figure', [
  text('value', 'Figure', { role: 'figure', required: true }),
  text('label', 'Label', { role: 'small', required: true }),
], { columns: 4, min: 1 })

/** Idarat TSO and Identiti ICT pages are built from the same blocks. */
export const workSections: Record<string, SectionType> = {
  'work-hero': {
    label: 'Page header',
    description: 'The band at the top of the page with its title.',
    layout: { kind: 'hero' },
    fixed: true,
    note: heroNote,
    fields: heroFields,
  },
  'work-prose': {
    label: 'Introduction text',
    description: 'Paragraphs of text. The first one on a page sits beside the page title.',
    fields: [owner, paragraphs('paragraphs', 'Paragraphs', { required: true })],
  },
  'work-stats': {
    label: 'Statistics',
    description: 'A row of figures, each with a short label.',
    fields: [owner, text('title', 'Name of this row', { role: 'small', required: true }), figures],
  },
  'work-certs': {
    label: 'Certifications',
    description: 'The row of certification badges.',
    note: 'The badges are part of the website’s code. The title is editable.',
    fields: [owner, text('title', 'Heading', { role: 'h2', required: true })],
  },
  'work-partners': {
    label: 'Logo strip',
    description: 'A titled strip of client or partner logos.',
    note: 'The logos are part of the website’s code. The title is editable.',
    fields: [owner, join, sectionId, text('title', 'Heading', { role: 'h2', required: true })],
  },
  'work-cta': {
    label: 'Call to action',
    description: 'A closing line with a button to the contact page.',
    layout: { kind: 'center' },
    fields: [
      owner,
      join,
      text('title', 'Heading', { role: 'h2', optional: true }),
      text('copy', 'Text', { role: 'body', multiline: true, optional: true }),
      text('label', 'Button label', { role: 'button', required: true, help: 'The button opens the contact page.' }),
    ],
  },
  'work-preview': {
    label: 'Service line preview',
    description: 'The short introduction of a service line.',
    fixed: true,
    shownAt: '/what-we-do/tso#{line}',
    note: 'Visitors see this when they open the service line’s tab on the Idarat TSO page. Each service line has one, so it cannot be added or removed here.',
    fields: [
      owner,
      text('line', 'Service line', { hidden: true, system: true, identity: true }),
      text('title', 'Heading', { role: 'h2', required: true }),
      paragraphs('paragraphs', 'Paragraphs'),
      strings('chips', 'Services', 'service', { display: 'chips' }),
      link('link', 'Button'),
    ],
  },
  'work-section': {
    label: 'Content block',
    description: 'A heading followed by any of: text, cards, steps, reasons, bullet points, groups, brand logos, tags and buttons.',
    note: 'Every part added here shows on the website. How the block is arranged is its “Layout”, under the block’s settings; editing the wording never changes it.',
    fields: [
      owner,
      text('id', 'Page part', { hidden: true, system: true, identity: true }),
      {
        ...select('layout', 'Layout', workLayouts, {
          settings: true,
          help: 'How this block is arranged on the website. Parts the layout has no place of its own for are shown underneath it.',
        }),
        options: workLayouts.map(([value, label]) => ({ value, label, ...(layoutNeeds[value] ? { needs: layoutNeeds[value] } : {}) })),
      },
      sectionId,
      text('title', 'Heading', { role: 'h2' }),
      paragraphs('paragraphs', 'Paragraphs', { optional: true }),
      strings('chips', 'Tags', 'tag', { optional: true, display: 'chips' }),
      list('brands', 'Brand logos', 'brand group', [
        text('title', 'Group heading', { role: 'h3', help: 'Leave empty to show the brands in one row without a heading.' }),
        list('items', 'Brands', 'brand', [
          text('name', 'Brand name', { role: 'small', required: true }),
          image('logo', 'Logo', { ratio: '3 / 1', optional: true, help: 'Without a logo, the brand’s name is shown as text.' }),
        ], { columns: 4, min: 1 }),
      ], { optional: true }),
      list('steps', 'Steps', 'step', titleCopy, { optional: true, columns: 3 }),
      list('why', 'Reasons', 'reason', reason, { optional: true, columns: 3 }),
      list('items', 'Cards', 'card', card, { optional: true, columns: 3 }),
      strings('points', 'Bullet points', 'point', { optional: true, display: 'bullets' }),
      list('groups', 'Groups', 'group', [
        text('title', 'Title', { role: 'h3', required: true }),
        text('copy', 'Text', { role: 'body', multiline: true, optional: true }),
        paragraphs('paragraphs', 'Paragraphs', { optional: true }),
        strings('points', 'Bullet points', 'point', { optional: true, display: 'bullets' }),
        image('image', 'Product picture', { optional: true, ratio: '4 / 3' }),
      ], { optional: true, columns: 3 }),
      list('partner', 'Partner badge', 'partner', [
        text('name', 'Partner name', {
          role: 'h3',
          required: true,
          help: 'Not printed on the page: it names this block for screen readers, and describes the logo when the logo has no description of its own.',
        }),
        image('logo', 'Partner logo', { ratio: '3 / 1', required: true }),
        image('badge', 'Partnership badge', { ratio: '1 / 1', required: true }),
      ], { optional: true, max: 1 }),
      text('note', 'Closing note', { role: 'body', multiline: true, optional: true }),
      text('cta', 'Contact button label', { role: 'button', optional: true, help: 'The button opens the contact page.' }),
      link('link', 'Link under the section', { optional: true }),
    ],
  },
}

export const workAddable = ['work-section', 'work-prose', 'work-stats', 'work-partners', 'work-certs', 'work-cta']

/** Every section type an Idarat TSO or Identiti ICT page may hold. */
export const workAllowed = ['work-hero', ...workAddable, 'work-preview']

/** Idarat HCM pages have a set layout: each part below appears once, in the place the design gives it. */
export const hcmSections: Record<string, SectionType> = {
  'hcm-hero': {
    label: 'Page header',
    description: 'The band at the top of the page with its title.',
    layout: { kind: 'hero' },
    fixed: true,
    note: 'The “Request a Proposal” button is part of the website’s design.',
    fields: heroFields,
  },
  'hcm-intro': {
    label: 'Introduction text',
    fixed: true,
    note: 'Shown beside the page title. On the HCM Services page it sits beside the “Our HCM Services” heading instead.',
    fields: [paragraphs('paragraphs', 'Paragraphs', { required: true })],
  },
  'hcm-glance': {
    label: 'Statistics',
    fixed: true,
    fields: [figures],
  },
  'hcm-why': {
    label: 'Reasons',
    fixed: true,
    fields: [
      text('title', 'Heading', { role: 'h2', required: true }),
      list('items', 'Reasons', 'reason', titleCopy, { columns: 3, min: 1 }),
    ],
  },
  'hcm-trust': {
    label: 'Client logo strip',
    fixed: true,
    note: 'The logos are part of the website’s code. The title is editable.',
    fields: [text('title', 'Heading', { role: 'h2', required: true })],
  },
  'hcm-industries': {
    label: 'Industries banner',
    fixed: true,
    layout: { kind: 'split', columns: [['title', 'copy'], ['cta']] },
    fields: [
      text('title', 'Heading', { role: 'h2', required: true }),
      text('copy', 'Text', { role: 'body', multiline: true }),
      text('cta', 'Button label', { role: 'button', required: true, help: 'The button opens the Industries page.' }),
    ],
  },
  'hcm-group': {
    label: 'Service list',
    description: 'A heading with a list of services or steps.',
    fields: [
      select('style', 'Shown as', [
        ['stack', 'Numbered rows'],
        ['grid', 'Numbered grid'],
        ['steps', 'Steps down the page'],
        ['cards', 'Cards, with the introduction text beside the heading'],
      ], { settings: true }),
      text('title', 'Heading', { role: 'h2', required: true }),
      list('items', 'Entries', 'entry', [
        image('image', 'Picture', {
          ratio: '3 / 2',
          optional: true,
          when: { field: 'style', in: ['cards'], why: 'Entries have a picture only when the list is shown as cards.' },
        }),
        ...titleCopy,
        text('scope', 'Scope line', {
          role: 'small',
          multiline: true,
          optional: true,
          help: 'Shown as tags under the entry. Separate them with “ · ”.',
          when: { field: 'style', in: ['stack'], why: 'The scope line is drawn only when the list is shown as numbered rows.' },
        }),
      ], { columns: 2, min: 1 }),
    ],
  },
  'hcm-models': {
    label: 'Service models',
    fixed: true,
    fields: [
      text('title', 'Heading', { role: 'h2', required: true }),
      text('intro', 'Introduction', { role: 'body', multiline: true, optional: true }),
      list('items', 'Models', 'model', titleCopy, { columns: 3, min: 1 }),
    ],
  },
  'hcm-download': {
    label: 'App download banner',
    fixed: true,
    note: 'The App Store and Google Play badges are part of the website’s design.',
    layout: { kind: 'split', columns: [['image'], ['text']] },
    fields: [
      image('image', 'Picture', { ratio: '4 / 3', required: true }),
      text('text', 'Text', { role: 'lead', multiline: true, required: true }),
    ],
  },
  'hcm-close': {
    label: 'Call to action',
    fixed: true,
    layout: { kind: 'center' },
    fields: [
      text('title', 'Heading', { role: 'h2', required: true }),
      text('copy', 'Text', { role: 'body', multiline: true }),
      text('cta', 'Button label', { role: 'button', required: true, help: 'The button opens the contact page.' }),
    ],
  },
}

const industryItem = [
  ...titleCopy,
  list('links', 'Links', 'link', [
    text('label', 'Label', { role: 'small', required: true }),
    text('to', 'Destination', { role: 'small', required: true, help: 'A page on this website, such as /what-we-do/tso/rollout#ran.' }),
  ], { display: 'chips' }),
]

export const industrySections: Record<string, SectionType> = {
  'industry-list': {
    label: 'Page header and texts',
    description: 'The header and the fixed texts of the Industries page.',
    fixed: true,
    note: 'The three figures in the header are counted by the website. The success stories shown are the entries under Insights.',
    fields: [
      text('eyebrow', 'Small label', { role: 'eyebrow' }),
      text('title', 'Page title', { role: 'h1', required: true }),
      text('lead', 'Introduction', { role: 'lead', multiline: true }),
      text('intro', 'Text above the industries', { role: 'body', multiline: true }),
      text('storiesHeading', 'Success stories heading', { role: 'h2', rich: true, required: true }),
      text('storiesLink', 'Success stories link label', { role: 'button', required: true }),
      text('ctaTitle', 'Closing heading', { role: 'h2', required: true }),
      text('ctaCopy', 'Closing text', { role: 'body', multiline: true }),
      text('ctaAction', 'Closing button label', { role: 'button', required: true, help: 'The button opens the contact page.' }),
      image('image', 'Background picture', { ratio: '16 / 4', required: true, decorative: true }),
    ],
  },
  industry: {
    label: 'Industry',
    description: 'One industry: its card on the Industries page and its own page.',
    summary: ['photo', 'title', 'copy', 'cardCta', 'slug'],
    detailPath: '/what-we-do/industries/{slug}',
    note: 'The small labels (Overview, Challenges, How We Help, FAQ) and the business logos are part of the website’s design.',
    fields: [
      image('photo', 'Picture', { ratio: '16 / 9', required: true, help: 'Shown on the industry’s card and behind its page header.' }),
      text('title', 'Industry name', { role: 'h1', required: true }),
      text('copy', 'Short description', { role: 'body', multiline: true, required: true, help: 'Shown on the industry’s card and beside its overview.' }),
      text('cardCta', 'Card link label', { role: 'button', required: true }),
      text('lead', 'Introduction in the page header', { role: 'lead', multiline: true, required: true }),
      text('overview', 'Overview text', { role: 'lead', multiline: true, required: true }),
      text('challengesTitle', 'Challenges heading', { role: 'h2', required: true }),
      list('challengeGroups', 'Challenge groups', 'group', [
        text('heading', 'Group heading', { role: 'h3', optional: true }),
        list('items', 'Challenges', 'challenge', industryItem, { columns: 2, min: 1 }),
      ], { min: 1 }),
      text('supportTitle', 'How we help heading', { role: 'h2', required: true }),
      list('support', 'How each business helps', 'business', [
        text('title', 'Business', { role: 'h3', required: true, help: 'Start with HCM, TSO or ICT to show that business’s logo.' }),
        list('items', 'Services', 'service', industryItem, { columns: 2, min: 1 }),
      ], { min: 1 }),
      list('notes', 'Notes', 'note', industryItem, { optional: true }),
      list('faqs', 'Questions and answers', 'question', [
        text('q', 'Question', { role: 'h3', required: true }),
        text('a', 'Answer', { role: 'body', multiline: true, required: true }),
      ], { min: 1 }),
      refs('related', 'Related industries', 'industry', {
        help: 'Shown as cards at the end of the page. They keep pointing at the right industry when its name or address changes.',
      }),
      text('cta', 'Closing heading', { role: 'h2', required: true }),
      text('slug', 'Address name', {
        role: 'small',
        slug: true,
        required: true,
        help: 'The last part of the page address: /what-we-do/industries/address-name. Changing it breaks existing links to this industry.',
      }),
    ],
  },
}
