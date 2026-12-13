import type { Field } from '@/content/types'

/* Short ways to describe a section's fields. */

type Extra = Partial<Omit<Field, 'name' | 'kind' | 'label'>>

export const text = (name: string, label: string, extra: Extra = {}): Field => ({ name, kind: 'text', label, ...extra })

export const paragraphs = (name: string, label: string, extra: Extra = {}): Field => ({ name, kind: 'paragraphs', label, ...extra })

export const strings = (name: string, label: string, itemLabel: string, extra: Extra = {}): Field => ({
  name,
  kind: 'strings',
  label,
  itemLabel,
  ...extra,
})

/** A choice of other entries of the same document, kept by their ids. */
export const refs = (name: string, label: string, ref: string, extra: Extra = {}): Field => ({ name, kind: 'refs', label, ref, ...extra })

export const image = (name: string, label: string, extra: Extra = {}): Field => ({ name, kind: 'image', label, ...extra })

export const link = (name: string, label: string, extra: Extra = {}): Field => ({ name, kind: 'link', label, ...extra })

export const list = (name: string, label: string, itemLabel: string, item: Field[], extra: Extra = {}): Field => ({
  name,
  kind: 'list',
  label,
  itemLabel,
  item,
  ...extra,
})

export const select = (name: string, label: string, options: [string, string][], extra: Extra = {}): Field => ({
  name,
  kind: 'select',
  label,
  options: options.map(([value, optionLabel]) => ({ value, label: optionLabel })),
  ...extra,
})

export const toggle = (name: string, label: string, extra: Extra = {}): Field => ({ name, kind: 'boolean', label, ...extra })

export const anchor = text('anchor', 'Section ID', {
  settings: true,
  unique: true,
  help: 'Links such as /about#about-presence use this to jump to the section. Letters, numbers and dashes.',
})

export const navLabel = text('navLabel', 'Label in the page menu', {
  settings: true,
  help: 'Leave empty to keep this section out of the menu under the page header.',
})

export const paper = toggle('paper', 'White background', { settings: true })

export const titleCopy = [
  text('title', 'Title', { role: 'h3', required: true }),
  text('copy', 'Text', { role: 'body', multiline: true }),
]

export const logoSets: [string, string][] = [
  ['', 'No logo strip'],
  ['home', 'All clients'],
  ['hcm', 'HCM clients'],
  ['tso', 'TSO clients'],
  ['partners', 'Technology partners'],
]

export const logosNote = 'The logos in the strip are part of the website’s code. Its title and which set it shows are editable.'
