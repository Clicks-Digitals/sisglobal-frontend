import type { SectionType } from '@/content/types'

import { anchor, image, list, logoSets, logosNote, navLabel, paper, paragraphs, select, text, titleCopy } from './fields'

/* Section types shared by the free-form pages: About, Home and Contact. */

export const commonSections: Record<string, SectionType> = {
  hero: {
    label: 'Page header',
    description: 'The band at the top of the page with its title.',
    layout: { kind: 'hero' },
    fields: [
      text('eyebrow', 'Small label', { role: 'eyebrow' }),
      text('title', 'Page title', { role: 'h1', required: true }),
      text('lead', 'Introduction', { role: 'lead', multiline: true }),
      image('image', 'Background picture', { ratio: '16 / 4', required: true, decorative: true }),
    ],
  },
  intro: {
    label: 'Text',
    description: 'A heading on the left with paragraphs on the right.',
    layout: { kind: 'split', columns: [['title'], ['paragraphs']] },
    fields: [
      anchor,
      navLabel,
      paper,
      text('title', 'Heading', { role: 'h2', required: true }),
      paragraphs('paragraphs', 'Paragraphs', { required: true }),
      select('profile', 'Company profile download button', [
        ['', 'No button'],
        ['sis', 'SIS Global profile'],
        ['hcm', 'Idarat HCM profile'],
        ['tso', 'Idarat TSO profile'],
        ['ict', 'Identiti ICT profile'],
      ], { settings: true }),
    ],
  },
  stats: {
    label: 'Statistics',
    description: 'A row of figures, each with a short label.',
    fields: [
      text('label', 'Name of this row', {
        settings: true,
        required: true,
        help: 'Read out by screen readers. Not shown on the page.',
      }),
      list('items', 'Figures', 'figure', [
        text('value', 'Figure', { role: 'figure', required: true }),
        text('label', 'Label', { role: 'small', required: true }),
      ], { columns: 4, min: 1 }),
    ],
  },
  columns: {
    label: 'Text columns',
    description: 'A heading with short titled texts side by side.',
    fields: [
      anchor,
      navLabel,
      text('title', 'Heading', { role: 'h2', required: true }),
      list('items', 'Columns', 'column', titleCopy, { columns: 2, min: 1 }),
    ],
  },
  timeline: {
    label: 'Timeline',
    description: 'Milestones by year.',
    fields: [
      anchor,
      navLabel,
      text('title', 'Heading', { role: 'h2', required: true }),
      list('items', 'Milestones', 'milestone', [
        text('year', 'Year', { role: 'eyebrow', required: true }),
        text('title', 'Title', { role: 'h3', required: true }),
        text('copy', 'Text', { role: 'body', multiline: true }),
      ], { columns: 3, min: 2 }),
    ],
  },
  tiles: {
    label: 'Numbered tiles',
    description: 'A heading with a row of numbered boxes.',
    fields: [
      anchor,
      navLabel,
      paper,
      text('title', 'Heading', { role: 'h2', required: true }),
      list('items', 'Tiles', 'tile', titleCopy, { columns: 4, min: 1 }),
    ],
  },
  numbered: {
    label: 'Numbered list',
    description: 'A heading with numbered points, each with a title and text.',
    fields: [
      anchor,
      navLabel,
      text('title', 'Heading', { role: 'h2', required: true }),
      list('items', 'Points', 'point', titleCopy, { columns: 2, min: 1 }),
    ],
  },
  quote: {
    label: 'Message with portrait',
    description: 'A portrait beside a quoted message and its author.',
    layout: { kind: 'split', columns: [['image'], ['label', 'title', 'paragraphs', 'name', 'role']] },
    fields: [
      anchor,
      navLabel,
      image('image', 'Portrait', { ratio: '4 / 5', required: true }),
      text('label', 'Small label', { role: 'eyebrow' }),
      text('title', 'Heading', { role: 'h2', required: true }),
      paragraphs('paragraphs', 'Message', { required: true }),
      text('name', 'Name', { role: 'h3', required: true }),
      text('role', 'Role', { role: 'small' }),
    ],
  },
  team: {
    label: 'Team',
    description: 'People with their role and a short bio.',
    fields: [
      anchor,
      navLabel,
      text('title', 'Heading', { role: 'h2', required: true }),
      list('members', 'People', 'person', [
        image('image', 'Photo', { ratio: '1 / 1', help: 'Without a photo, the person’s initials are shown.' }),
        text('name', 'Name', { role: 'h3', required: true }),
        text('role', 'Role', { role: 'small' }),
        text('bio', 'Bio', { role: 'body', multiline: true }),
      ], { columns: 5, min: 1 }),
    ],
  },
  certs: {
    label: 'Certifications',
    description: 'An introduction, certificate badges and a strip of client logos.',
    note: logosNote,
    layout: { kind: 'split', columns: [['title'], ['paragraphs']] },
    fields: [
      anchor,
      navLabel,
      paper,
      text('title', 'Heading', { role: 'h2', required: true }),
      paragraphs('paragraphs', 'Introduction'),
      list('items', 'Certificates', 'certificate', [
        image('logo', 'Badge', { ratio: '1 / 1', required: true }),
        text('code', 'Standard', { role: 'h3', required: true }),
        text('label', 'What it covers', { role: 'small' }),
      ], { columns: 5, min: 1 }),
      text('logosTitle', 'Logo strip title', { role: 'small' }),
      select('logos', 'Logo strip', logoSets, { settings: true }),
    ],
  },
  presence: {
    label: 'Map of locations',
    description: 'The interactive map with a heading and introduction.',
    note: 'The map and the list of countries are part of the website’s code.',
    fields: [
      anchor,
      navLabel,
      text('heading', 'Heading', { role: 'h2', required: true, rich: true, multiline: true }),
      text('lead', 'Introduction', { role: 'lead', multiline: true }),
    ],
  },
  offices: {
    label: 'Offices',
    description: 'Office addresses and contact details.',
    layout: { kind: 'split', columns: [['title'], ['lead']] },
    fields: [
      anchor,
      navLabel,
      paper,
      text('title', 'Heading', { role: 'h2', required: true }),
      text('lead', 'Introduction', { role: 'body', multiline: true }),
      list('offices', 'Offices', 'office', [
        text('country', 'Country', { role: 'h3', required: true }),
        text('city', 'City', { role: 'small' }),
        text('place', 'Note after the city', { role: 'small', help: 'For example “Headquarters”.' }),
        paragraphs('lines', 'Address lines', { itemLabel: 'line' }),
        text('phone', 'Phone', { role: 'small' }),
        text('email', 'Email', { role: 'small' }),
      ], { columns: 4, min: 1 }),
      text('missing', 'Closing question', { role: 'body' }),
      text('action', 'Contact button label', { role: 'button', required: true, help: 'The button opens the contact page.' }),
    ],
  },
  contact: {
    label: 'Contact details and form',
    description: 'Contact details on the left and the enquiry form on the right.',
    note: 'The headquarters address, phone and office email are the first office in the Offices section of the About page. The form’s fields are part of the website’s code.',
    layout: { kind: 'split', columns: [['title', 'copy', 'headquartersLabel', 'phoneLabel', 'emailLabel', 'email'], []] },
    fields: [
      text('title', 'Heading', { role: 'h2', required: true }),
      text('copy', 'Text', { role: 'body', multiline: true }),
      text('headquartersLabel', 'Label above the address', { role: 'small', required: true }),
      text('phoneLabel', 'Label above the phone number', { role: 'small', required: true }),
      text('emailLabel', 'Label above the email addresses', { role: 'small', required: true }),
      text('email', 'General email address', { role: 'body' }),
    ],
  },
  cta: {
    label: 'Call to action',
    description: 'A closing band with a button to the contact page.',
    layout: { kind: 'center' },
    fields: [
      text('title', 'Heading', { role: 'h2', required: true }),
      text('copy', 'Text', { role: 'body', multiline: true }),
      text('action', 'Button label', { role: 'button', required: true, help: 'The button opens the contact page.' }),
    ],
  },
}

/** Section types that can be added to any free-form page. */
export const commonAddable = [
  'intro',
  'stats',
  'columns',
  'timeline',
  'tiles',
  'numbered',
  'quote',
  'team',
  'certs',
  'presence',
  'offices',
  'cta',
]
