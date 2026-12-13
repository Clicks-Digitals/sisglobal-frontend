/**
 * The content model shared by the website, the API and the CMS panel.
 *
 * A document is an ordered list of sections. Each section has a stable `uid`, a
 * `type` and that type's fields. The website renders sections with its styled
 * components; the CMS renders the same sections as simple editable forms.
 */

/** A picture: either a file shipped with the website, or one uploaded through the CMS. */
export type ImageRef = { asset: string; alt: string } | { media: number; alt: string }

export type LinkValue = { label: string; to: string }

export type Section = { uid: string; type: string }

export type Doc<S extends Section = Section> = { sections: S[] }

export type FieldKind = 'text' | 'paragraphs' | 'strings' | 'link' | 'image' | 'select' | 'boolean' | 'list' | 'refs'

/** How a text field reads on the page, so the CMS can size it accordingly. */
export type TextRole = 'eyebrow' | 'h1' | 'h2' | 'h3' | 'lead' | 'body' | 'small' | 'button' | 'figure'

export type Field = {
  name: string
  kind: FieldKind
  label: string
  role?: TextRole
  /** Must be filled in before the page can be published. */
  required?: boolean
  /** A part of the section that can be added and removed, rather than one that is always there. */
  optional?: boolean
  /** Edited in the section's settings popover instead of on the page. */
  settings?: boolean
  /** Kept in the content but not shown in the CMS (ids the website's routes depend on). */
  hidden?: boolean
  /** Text may contain line breaks and *emphasis*. */
  rich?: boolean
  /** Text that forms part of a page address: lowercase letters, numbers and dashes, unique among entries of its kind. */
  slug?: boolean
  /** Text that must read as a date: a month and year, or a full date. */
  date?: boolean
  multiline?: boolean
  help?: string
  /** `needs`: the part of the section this choice arranges. Without that part the choice changes nothing, and the editor says so. */
  options?: { value: string; label: string; needs?: { field: string; label: string } }[]
  /** Image: width / height, to size the placeholder. */
  ratio?: string
  /** Link: the destination is fixed by the design, only the label is editable. */
  labelOnly?: boolean
  /** Refs: the section type of the entries that can be chosen. They are stored by section id, so renaming one keeps the reference. */
  ref?: string
  /** List: the fields of each entry. */
  item?: Field[]
  itemLabel?: string
  columns?: number
  display?: 'cards' | 'rows' | 'chips' | 'bullets'
  min?: number
  max?: number
  /** List: entries cannot be added, removed or reordered. */
  fixed?: boolean
  /**
   * Structure the system looks after (which part of the page a section belongs to, which service it
   * opens). Never shown in the CMS, set when the section is created, and the API refuses a change to it.
   */
  system?: boolean
  /** With `system`: the section is one the website's navigation depends on, so it cannot be added or removed. */
  identity?: boolean
  /**
   * Offered only while another field of the same section has one of these values, because the website
   * draws it only then. `why` tells the editor so. The stored value is kept either way.
   */
  when?: { field: string; in: string[]; why: string }
  /** Text: must be unique among the sections of the page (an id to jump to). */
  unique?: boolean
  /** Image: drawn as a background behind text, so it is decoration and takes no description. */
  decorative?: boolean
}

export type SectionLayout = {
  kind: 'stack' | 'split' | 'hero' | 'center'
  /** For `split`: the field names in each column. */
  columns?: string[][]
}

export type SectionType = {
  label: string
  description?: string
  fields: Field[]
  layout?: SectionLayout
  /** Fields shown when the section appears as an entry on a collection's list page. */
  summary?: string[]
  /** Collection entries: the page that shows one entry, e.g. `/insights/{slug}`. */
  detailPath?: string
  /** Shown in the CMS under the section, for parts of it that are not editable. */
  note?: string
  /** The design needs exactly the sections of this type that exist: they cannot be added, moved or deleted. */
  fixed?: boolean
  /** Where on the website a section of this type shows, when that is not the page it is edited on. `{field}` is filled in from the section. */
  shownAt?: string
}

export type DocType = {
  label: string
  /** Section types this kind of document may contain. */
  allow: string[]
  /** Section types that must be present. */
  require?: string[]
  /** Section type that must come first. */
  first?: string
  /** The order in which the website draws the kinds of section, for pages with a set design. Sections are kept in this order. */
  order?: string[]
}

export type PageScope = {
  /** Show the run of sections led by the one whose `field` equals `value` (null: the run before the first such section). */
  group?: { field: string; value: string | null }
  /** Show only sections whose fields have these values. `:name` takes the value from the page address. */
  where?: Record<string, string>
  /** Section types that are always shown. */
  keep?: string[]
  /** The section whose `lead` field is filled in opens this part of the page and holds its place. */
  lead?: string
}

export type PageDef = {
  /** Public address. May end in `#hash`, and may contain `:params` for collection entries. */
  path: string
  title: string
  doc: string
  scope?: PageScope
  view?: 'summary'
  /** Section types that can be added on this page. Defaults to everything the document allows. */
  add?: string[]
  /** Sections cannot be added, moved or removed on this page. */
  locked?: boolean
  /** Rows of tabs shown under the main navigation, mirroring the public page. */
  tabs?: string[]
  /** Fields that have no effect on this page, and why. The CMS leaves them out here and says so. */
  without?: { field: string; why: string }[]
}

/** `opens`: in a row of tabs, the id of the row of tabs shown under this one. */
export type NavItem = { label: string; path?: string; children?: NavItem[]; opens?: string }

export type SeedDocument = { key: string; type: string; title: string; content: Doc }

export type SiteDefinition = {
  sectionTypes: Record<string, SectionType>
  docTypes: Record<string, DocType>
  documents: SeedDocument[]
  pages: PageDef[]
  nav: NavItem[]
  tabs: Record<string, NavItem[]>
  /** The header, footer and site details the website ships with, until they are changed in the CMS. */
  defaults: { navigation: Navigation; settings: SiteSettings }
  /** What the API needs to bring content saved in an earlier shape up to date (see content/workUpgrade.ts). */
  upgrade: { brandLogos: Record<string, string>; serviceCtaLabel: string }
}

export type MediaMap = Record<string, { url: string; width: number; height: number }>

/** A link in the header or footer. `to` is a page address, a web address, or a mailto: or tel: link. */
export type MenuLink = { id: string; label: string; to: string; visible: boolean; note?: string }

/** A header entry: a link, or a menu of links when it has `children`. */
export type HeaderItem = MenuLink & { children?: MenuLink[] }

export type FooterColumn = {
  id: string
  title: string
  visible: boolean
  /** Also lists the contact email and the social media links. */
  contact: boolean
  links: MenuLink[]
}

export type Navigation = {
  header: HeaderItem[]
  /** The button at the end of the header, which leads to the contact page. */
  cta: { label: string; visible: boolean }
  footer: FooterColumn[]
}

/** A picture chosen in the CMS. Null means the website's own picture is used. */
export type MediaRef = { media: number; alt: string } | null

export type SiteSettings = {
  general: { siteName: string; description: string; legal: string; logo?: MediaRef; favicon?: MediaRef }
  contact: { email: string; social: { id: string; label: string; url: string }[] }
  integrations?: { analyticsId: string; tagManagerId: string }
}

export type PageSeo = {
  title: string
  description: string
  ogTitle: string
  ogDescription: string
  image: MediaRef
  canonical: string
  noindex: boolean
}

export type SeoSettings = {
  global: { siteUrl: string; titleSuffix: string; description: string; image: MediaRef; indexing: boolean }
  pages: Record<string, PageSeo>
  redirects: { from: string; to: string }[]
}

/** Site-wide settings saved in the CMS. A part that was never saved is absent, and the website's own is used. */
export type SiteChrome = {
  navigation?: Navigation
  settings?: SiteSettings
  seo?: SeoSettings
  /** Addresses taken off the website. A hidden address also hides the pages under it. */
  hidden?: string[]
}

export type ContentBundle = {
  version: string
  documents: Record<string, Doc>
  media: MediaMap
  site?: SiteChrome
}
