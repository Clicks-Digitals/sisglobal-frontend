import type { ImageRef, LinkValue } from '@/content/types'

/** Fields every section of a free-form page can have. */
type Base<T extends string> = {
  uid: string
  type: T
  /** HTML id, so links such as /about#about-presence can point at the section. */
  anchor?: string
  /** Label in the page's own menu. Sections without one stay out of the menu. */
  navLabel?: string
  /** White background instead of the page's default tint. */
  paper?: boolean
}

export type TitleCopy = { title: string; copy: string }
export type StatValue = { value: string; label: string }
export type LogoSet = '' | 'home' | 'hcm' | 'tso' | 'partners'
export type ProfileId = '' | 'sis' | 'hcm' | 'tso' | 'ict'

export type HeroSection = Base<'hero'> & {
  eyebrow: string
  title: string
  lead: string
  image: ImageRef | null
}

export type IntroSection = Base<'intro'> & {
  title: string
  paragraphs: string[]
  profile: ProfileId
}

export type StatsSection = Base<'stats'> & { label: string; items: StatValue[] }

export type ColumnsSection = Base<'columns'> & { title: string; items: TitleCopy[] }

export type TimelineSection = Base<'timeline'> & {
  title: string
  items: { year: string; title: string; copy: string }[]
}

export type TilesSection = Base<'tiles'> & { title: string; items: TitleCopy[] }

export type NumberedSection = Base<'numbered'> & { title: string; items: TitleCopy[] }

export type QuoteSection = Base<'quote'> & {
  label: string
  title: string
  paragraphs: string[]
  name: string
  role: string
  image: ImageRef | null
}

export type TeamSection = Base<'team'> & {
  title: string
  members: { name: string; role: string; bio: string; image?: ImageRef | null }[]
}

export type CertsSection = Base<'certs'> & {
  title: string
  paragraphs: string[]
  items: { code: string; label: string; logo: ImageRef | null }[]
  logosTitle: string
  logos: LogoSet
}

export type PresenceSection = Base<'presence'> & { heading: string; lead: string }

export type Office = {
  country: string
  city: string
  place: string
  lines: string[]
  phone: string
  email: string
}

export type OfficesSection = Base<'offices'> & {
  title: string
  lead: string
  offices: Office[]
  missing: string
  action: string
}

export type CtaSection = Base<'cta'> & { title: string; copy: string; action: string }

export type HomeHeroSection = Base<'home-hero'> & {
  image: ImageRef | null
  action: string
  units: { key: string; label: string; eyebrow: string; title: string }[]
}

export type HomeAboutSection = Base<'home-about'> & {
  logosTitle: string
  logos: LogoSet
  heading: string
  lead: string
  copy: string
  cards: { key: string; label: string; title: string; copy: string; link: LinkValue; image: ImageRef | null }[]
}

export type HomeDifferenceSection = Base<'home-difference'> & {
  eyebrow: string
  heading: string
  image: ImageRef | null
  pillars: TitleCopy[]
  industriesTitle: string
  industriesLink: LinkValue
}

export type HomeStoriesSection = Base<'home-stories'> & {
  eyebrow: string
  heading: string
  copy: string
  link: LinkValue
  featured: string
  action: string
  partnersTitle: string
}

export type HomeSplitSection = Base<'home-split'> & {
  panes: { key: string; eyebrow: string; heading: string; copy: string; link: LinkValue; image: ImageRef | null }[]
}

export type ContactSection = Base<'contact'> & {
  title: string
  copy: string
  headquartersLabel: string
  phoneLabel: string
  emailLabel: string
  email: string
}

export type PageSection =
  | HeroSection
  | IntroSection
  | StatsSection
  | ColumnsSection
  | TimelineSection
  | TilesSection
  | NumberedSection
  | QuoteSection
  | TeamSection
  | CertsSection
  | PresenceSection
  | OfficesSection
  | CtaSection
  | HomeHeroSection
  | HomeAboutSection
  | HomeDifferenceSection
  | HomeStoriesSection
  | HomeSplitSection
  | ContactSection
