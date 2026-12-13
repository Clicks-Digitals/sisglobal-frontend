import { Fragment } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import Arrow from '@/components/Arrow'
import CompanyProfileLink from '@/components/CompanyProfileLink'
import ContactForm from '@/components/ContactForm'
import ContactLink from '@/components/ContactLink'
import GlobalPresenceSection from '@/components/GlobalPresenceSection'
import IntroSplit from '@/components/IntroSplit'
import LogoMarquee from '@/components/LogoMarquee'
import type { LogoItem } from '@/components/LogoMarquee'
import PageSubnav from '@/components/PageSubnav'
import StatisticsBar from '@/components/StatisticsBar'
import StoryDial from '@/components/StoryDial'
import Rich from '@/content/Rich'
import type {
  CertsSection,
  ColumnsSection,
  ContactSection,
  CtaSection,
  HeroSection,
  IntroSection,
  LogoSet,
  NumberedSection,
  Office,
  OfficesSection,
  PageSection,
  QuoteSection,
  TeamSection,
  TilesSection,
} from '@/content/sections'
import { useDoc, useImageUrl } from '@/content/store'
import { companyProfile } from '@/data/companyProfiles'
import { contactTo } from '@/data/contact'
import { hcmClients } from '@/data/hcmClients'
import { homeClients } from '@/data/homeClients'
import { techPartners } from '@/data/techPartners'
import { tsoClients } from '@/data/tsoClients'
import { cn } from '@/lib/cn'

const logoSets: Record<Exclude<LogoSet, ''>, LogoItem[]> = {
  home: homeClients,
  hcm: hcmClients,
  tso: tsoClients,
  partners: techPartners,
}

export function logosFor(set: LogoSet | undefined): LogoItem[] | undefined {
  return set ? logoSets[set] : undefined
}

function number(index: number) {
  return String(index + 1).padStart(2, '0')
}

function sectionClass(section: { paper?: boolean }) {
  return cn('about-section section', section.paper && 'is-paper')
}

export function Hero({ section, titleId }: { section: HeroSection; titleId: string }) {
  const image = useImageUrl()(section.image)
  return (
    <section className="about-hero" aria-labelledby={titleId}>
      <div className="about-hero-visual" style={image ? { backgroundImage: `url(${image})` } : undefined} aria-hidden="true" />
      <div className="container about-hero-inner">
        <div className="about-hero-copy">
          {section.eyebrow ? <p className="eyebrow light">{section.eyebrow}</p> : null}
          <h1 id={titleId}>{section.title}</h1>
          {section.lead ? <p>{section.lead}</p> : null}
        </div>
      </div>
    </section>
  )
}

function Intro({ section }: { section: IntroSection }) {
  return (
    <section id={section.anchor || undefined} className={sectionClass(section)}>
      <div className="container">
        <IntroSplit title={section.title}>
          {section.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          {section.profile ? <CompanyProfileLink profile={companyProfile(section.profile)} /> : null}
        </IntroSplit>
      </div>
    </section>
  )
}

function Columns({ section }: { section: ColumnsSection }) {
  return (
    <section id={section.anchor || undefined} className="about-section section">
      <div className="container">
        <h2>{section.title}</h2>
        <div className="about-vm">
          {section.items.map((item, index) => (
            <article key={index}>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Tiles({ section }: { section: TilesSection }) {
  return (
    <section id={section.anchor || undefined} className={sectionClass(section)}>
      <div className="container">
        <h2>{section.title}</h2>
        <div className="about-tiles">
          {section.items.map((item, index) => (
            <article key={index}>
              <span>{number(index)}</span>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Numbered({ section }: { section: NumberedSection }) {
  return (
    <section id={section.anchor || undefined} className="about-section section">
      <div className="container">
        <h2>{section.title}</h2>
        <ol className="hcm-why">
          {section.items.map((item, index) => (
            <li key={index}>
              <span>{number(index)}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Quote({ section }: { section: QuoteSection }) {
  const image = useImageUrl()(section.image)
  const titleId = `${section.anchor || section.uid}-title`
  return (
    <section id={section.anchor || undefined} className="about-ceo" aria-labelledby={titleId}>
      <div className="container about-ceo-grid">
        <div className="about-ceo-visual" data-curtain>
          {image ? <img src={image} alt={section.image?.alt ?? ''} /> : null}
        </div>
        <div className="about-ceo-copy">
          {section.label ? <p className="about-panel-label">{section.label}</p> : null}
          <h2 id={titleId}>{section.title}</h2>
          <blockquote>
            {section.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </blockquote>
          <cite>
            <strong>{section.name}</strong>
            {section.role}
          </cite>
        </div>
      </div>
    </section>
  )
}

function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

function Team({ section }: { section: TeamSection }) {
  const imageUrl = useImageUrl()
  return (
    <section id={section.anchor || undefined} className="about-section section">
      <div className="container">
        <h2>{section.title}</h2>
        <div className="about-team">
          {section.members.map((member, index) => {
            const photo = imageUrl(member.image)
            return (
              // Focusable so the bio that shows on hover is also reachable by keyboard.
              <article key={index} tabIndex={0}>
                {/* The name is beside the photo, so it is decoration unless the editor described it. */}
                <div className="about-team-photo" aria-hidden={photo && member.image?.alt ? undefined : 'true'}>
                  {photo ? <img src={photo} alt={member.image?.alt ?? ''} /> : <span>{initials(member.name)}</span>}
                </div>
                <div className="about-team-copy">
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </div>
                <p className="about-team-bio">{member.bio}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Certs({ section }: { section: CertsSection }) {
  const imageUrl = useImageUrl()
  const logos = logosFor(section.logos)
  return (
    <section id={section.anchor || undefined} className={sectionClass(section)}>
      <div className="container">
        <IntroSplit title={section.title}>
          {section.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </IntroSplit>
        <div className="about-certs">
          {section.items.map((item, index) => (
            <article key={index}>
              <img src={imageUrl(item.logo)} alt={item.logo?.alt ?? ''} />
              <h3>{item.code}</h3>
              <p>{item.label}</p>
            </article>
          ))}
        </div>
        {logos ? (
          <div className="trusted-logos-block">
            <h2 className="logo-strip-label">{section.logosTitle}</h2>
            <LogoMarquee items={logos} />
          </div>
        ) : null}
      </div>
    </section>
  )
}

export function officeTitle(office: Office) {
  if (office.city && office.place) return `${office.country} – ${office.city} (${office.place})`
  if (office.city) return `${office.country} – ${office.city}`
  return office.country
}

export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, '')}`
}

function Offices({ section }: { section: OfficesSection }) {
  const navigate = useNavigate()
  const location = useLocation()
  return (
    <section id={section.anchor || undefined} className={sectionClass(section)}>
      <div className="container">
        <IntroSplit title={section.title}>
          <p>{section.lead}</p>
        </IntroSplit>
        <div className="about-offices">
          {section.offices.map((office, index) => (
            <article key={index}>
              <h3>{officeTitle(office)}</h3>
              {office.lines.map((line, lineIndex) => <p key={lineIndex}>{line}</p>)}
              {office.phone ? <a href={telHref(office.phone)}>{office.phone}</a> : null}
              {office.email ? <a href={`mailto:${office.email}`}>{office.email}</a> : null}
            </article>
          ))}
        </div>
        <p className="about-missing">
          {section.missing}{' '}
          <button className="text-link" type="button" onClick={() => navigate(contactTo(location.pathname))}>
            {section.action} <Arrow />
          </button>
        </p>
      </div>
    </section>
  )
}

export function Cta({ section }: { section: CtaSection }) {
  return (
    <section className="about-cta">
      <div className="container">
        <h2>{section.title}</h2>
        {section.copy ? <p>{section.copy}</p> : null}
        <ContactLink className="button button-primary">
          {section.action} <Arrow />
        </ContactLink>
      </div>
    </section>
  )
}

function Contact({ section }: { section: ContactSection }) {
  // The headquarters details are the first office listed on the About page, so they are edited in one place.
  const about = useDoc<PageSection>('about')
  const offices = about.sections.find((item): item is OfficesSection => item.type === 'offices')
  const hq = offices?.offices[0]
  return (
    <section id="contact" className="surface-band surface-mist contact-panel">
      <div className="container contact-layout">
        <div className="contact-copy">
          <h2>{section.title}</h2>
          {section.copy ? <p>{section.copy}</p> : null}
          <div className="contact-details">
            {hq ? (
              <div>
                <span>{section.headquartersLabel}</span>
                <b>{hq.city}, {hq.country}</b>
                {hq.lines.map((line, index) => <p key={index}>{line}</p>)}
              </div>
            ) : null}
            {hq?.phone ? (
              <div>
                <span>{section.phoneLabel}</span>
                <b><a href={telHref(hq.phone)}>{hq.phone}</a></b>
              </div>
            ) : null}
            <div>
              <span>{section.emailLabel}</span>
              {section.email ? <b><a href={`mailto:${section.email}`}>{section.email}</a></b> : null}
              {hq?.email ? <b><a href={`mailto:${hq.email}`}>{hq.email}</a></b> : null}
            </div>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  )
}

/** One section of a free-form page, drawn with the component its type belongs to. */
export function PageSectionView({ section }: { section: PageSection }) {
  switch (section.type) {
    case 'intro':
      return <Intro section={section} />
    case 'stats':
      return <StatisticsBar items={section.items} label={section.label} />
    case 'columns':
      return <Columns section={section} />
    case 'timeline':
      return (
        <section id={section.anchor || undefined} className="about-story-section">
          <div className="container">
            <StoryDial title={section.title} items={section.items} />
          </div>
        </section>
      )
    case 'tiles':
      return <Tiles section={section} />
    case 'numbered':
      return <Numbered section={section} />
    case 'quote':
      return <Quote section={section} />
    case 'team':
      return <Team section={section} />
    case 'certs':
      return <Certs section={section} />
    case 'presence':
      return (
        <GlobalPresenceSection
          sectionId={section.anchor || undefined}
          heading={<Rich text={section.heading} />}
          lead={section.lead}
        />
      )
    case 'offices':
      return <Offices section={section} />
    case 'cta':
      return <Cta section={section} />
    case 'contact':
      return <Contact section={section} />
    default:
      return null
  }
}

/**
 * A page made of a header followed by its sections in order. Sections that carry
 * a menu label are listed in the page's own menu under the header.
 */
export default function PageSections({ sections, titleId }: { sections: PageSection[]; titleId: string }) {
  const menu = sections.flatMap((section) =>
    section.anchor && section.navLabel ? [{ id: section.anchor, label: section.navLabel }] : [],
  )

  return (
    <>
      {sections.map((section, index) =>
        section.type === 'hero' ? (
          <Fragment key={section.uid}>
            <Hero section={section} titleId={titleId} />
            {index === 0 && menu.length ? <PageSubnav items={menu} /> : null}
          </Fragment>
        ) : (
          <PageSectionView key={section.uid} section={section} />
        ),
      )}
    </>
  )
}
