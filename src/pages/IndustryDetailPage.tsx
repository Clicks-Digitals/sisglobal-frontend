import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import Arrow from '@/components/Arrow'
import Missing from '@/components/ContentWait'
import ContactLink from '@/components/ContactLink'
import PageSubnav from '@/components/PageSubnav'
import { useIndustries } from '@/content/collections'
import { brandLogos } from '@/data/brand'
import type { IndustryItem, IndustrySupport } from '@/data/industryPages'

const sections = [
  { id: 'industry-overview', label: 'Overview' },
  { id: 'industry-challenges', label: 'Challenges' },
  { id: 'industry-support', label: 'How We Help' },
  { id: 'industry-faq', label: 'FAQ' },
]

type UnitKey = 'tso' | 'hcm' | 'ict'

function unitFromTitle(title: string): UnitKey | null {
  if (/TSO|Technical Services/i.test(title)) return 'tso'
  if (/HCM|Human Capital/i.test(title)) return 'hcm'
  if (/ICT|Information & Communication/i.test(title)) return 'ict'
  return null
}

function unitLabel(title: string) {
  const unit = unitFromTitle(title)
  if (unit === 'tso') return 'Idarat TSO'
  if (unit === 'hcm') return 'Idarat HCM'
  if (unit === 'ict') return 'Identiti ICT'
  return title
}

function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div className="industry-faq">
      {faqs.map((item, index) => {
        const expanded = open === index
        return (
          <article key={index} className={expanded ? 'is-open' : undefined}>
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setOpen(expanded ? null : index)}
            >
              <span>{item.q}</span>
              <svg className="industry-faq-chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3.5 6.25 8 10.75l4.5-4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {expanded ? <p>{item.a}</p> : null}
          </article>
        )
      })}
    </div>
  )
}

function ItemLinks({ links }: { links: IndustryItem['links'] }) {
  if (!links.length) return null
  return (
    <div className="industry-chips">
      {links.map((link, index) => (
        <Link
          // By position: two chips may carry the same label and destination.
          key={index}
          className="industry-chip"
          to={link.to}
          preventScrollReset={link.to.includes('#')}
        >
          {link.label}
        </Link>
      ))}
    </div>
  )
}

function SupportPanel({ group, paper = false }: { group: IndustrySupport; paper?: boolean }) {
  const unit = unitFromTitle(group.title)
  const logo = unit ? brandLogos[unit] : null

  return (
    <section className={paper ? 'industry-support-panel is-paper' : 'industry-support-panel'}>
      <header className="industry-support-head">
        <h3>{group.title}</h3>
        {logo ? <img src={logo.src} alt="" /> : null}
      </header>
      <div className="industry-support-grid">
        {group.items.map((item, index) => (
          <article key={index} className="industry-support-item">
            <h4>
              <span>{String(index + 1).padStart(2, '0')}</span>
              {item.title}
            </h4>
            <p>{item.copy}</p>
            <ItemLinks links={item.links} />
          </article>
        ))}
      </div>
    </section>
  )
}

export default function IndustryDetailPage() {
  const { slug } = useParams()
  const industries = useIndustries()
  const listing = slug ? industries.card(slug) : undefined
  const page = slug ? industries.get(slug) : undefined

  if (!listing || !page) return <Missing to="/what-we-do/industries" />

  const related = page.related

  return (
    <main className="work-page industry-page">
      <section className="about-hero" aria-labelledby="industry-title">
        <div className="about-hero-visual" style={{ backgroundImage: `url(${listing.picture})` }} aria-hidden="true" />
        <div className="container about-hero-inner">
          <div className="about-hero-copy">
            <p className="industry-crumb">
              <Link to="/what-we-do/industries">Industries</Link>
              <span aria-hidden="true">/</span>
              {listing.title}
            </p>
            <h1 id="industry-title">{listing.title}</h1>
            <p>{page.intro[0]}</p>
            <ul className="industry-hero-units">
              {page.support.map((group, index) => (
                <li key={index}>{unitLabel(group.title)}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <PageSubnav className="page-subnav-work" items={sections} />

      <section id="industry-overview" className="industry-block section">
        <div className="container">
          <div className="industry-overview">
            <div>
              <p className="about-panel-label">Overview</p>
              <p className="industry-overview-aside">{listing.copy}</p>
            </div>
            <p className="industry-overview-lead">{page.intro[1]}</p>
          </div>
        </div>
      </section>

      <section id="industry-challenges" className="industry-block is-paper section">
        <div className="container">
          <div className="industry-section-head">
            <p className="about-panel-label">Challenges</p>
            <h2>{page.challengesTitle}</h2>
          </div>
          {page.challengeGroups.map((group, groupIndex) => (
            <div key={groupIndex} className="industry-group">
              {group.heading ? <h3 className="industry-group-heading">{group.heading}</h3> : null}
              <div className="industry-challenge-grid">
                {group.items.map((item, index) => (
                  <article key={index} className="industry-challenge">
                    <h3>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      {item.title}
                    </h3>
                    <p>{item.copy}</p>
                    <ItemLinks links={item.links} />
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="industry-support" className="industry-block section">
        <div className="container">
          <div className="industry-section-head">
            <p className="about-panel-label">How We Help</p>
            <h2>{page.supportTitle}</h2>
          </div>
          {page.support.map((group, index) => (
            <SupportPanel key={index} group={group} paper={index === 1} />
          ))}
          {page.notes?.map((note, index) => (
            <article key={index} className="industry-note">
              <h3>{note.title}</h3>
              <p>{note.copy}</p>
              <ItemLinks links={note.links} />
            </article>
          ))}
        </div>
      </section>

      <section id="industry-faq" className="industry-block is-paper section">
        <div className="container">
          <div className="industry-faq-head">
            <h2>FAQ</h2>
          </div>
          <FaqList faqs={page.faqs} />
          {related.length ? (
            <div className="industry-related">
              <p className="about-panel-label">Related Industries</p>
              <div className="industry-related-grid">
                {related.map((item) => (
                  <Link key={item.uid} className="industry-related-card" to={`/what-we-do/industries/${item.slug}`}>
                    <div className="about-card-media" data-curtain>
                      <img src={item.picture} alt={item.pictureAlt} />
                    </div>
                    <div>
                      <h3>{item.title}</h3>
                      <span className="text-link">{item.cta} <Arrow /></span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <section className="about-cta industries-cta">
        <div className="container">
          <h2>{page.cta}</h2>
          <ContactLink className="button button-primary">
            Contact Us <Arrow />
          </ContactLink>
        </div>
      </section>
    </main>
  )
}
