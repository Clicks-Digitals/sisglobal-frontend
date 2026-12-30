import { createContext, useContext, useRef } from 'react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

import iso14001 from '@/assets/certs/iso-14001.png'
import iso22301 from '@/assets/certs/iso-22301.png'
import iso27001 from '@/assets/certs/iso-27001.png'
import iso45001 from '@/assets/certs/iso-45001.png'
import iso9001 from '@/assets/certs/iso-9001.png'
import Arrow from '@/components/Arrow'
import CompanyProfileLink from '@/components/CompanyProfileLink'
import ContactLink from '@/components/ContactLink'
import { Steps, WhyFeature } from '@/components/HcmSectionView'
import IctProducts from '@/components/IctProducts'
import IntroSplit from '@/components/IntroSplit'
import LogoMarquee from '@/components/LogoMarquee'
import type { LogoItem } from '@/components/LogoMarquee'
import StatisticsBar from '@/components/StatisticsBar'
import { SurfaceBand, createSurfaceTones } from '@/components/SurfaceBand'
import { uploadedPhoto } from '@/content/images'
import { ownerOf, serviceIds } from '@/content/workBlocks'
import { cardPhotoKey } from '@/content/workRules'
import { ictAssignedPhoto } from '@/data/ictImages'
import type { CtaBlock, PreviewBlock, SectionBlock, WorkBlock, WorkBrand, WorkBrandGroup, WorkGroup, WorkLine, WorkPage, WorkPartner } from '@/content/work'
import { SERVICE_CTA_LABEL } from '@/content/workUpgrade'
import type { CompanyProfile } from '@/data/companyProfiles'
import { tsoClients } from '@/data/tsoClients'
import { tsoAssignedPhoto } from '@/data/tsoAssigned'
import { tsoPhoto } from '@/data/tsoImages'

const newIctCards = [
  'digital-twins',
  'process-automation',
  'digital-signage',
  'professional-audio',
  'vehicle-barrier',
]

function isNewCard(item: WorkLine) {
  const href = item.href ?? ''
  return newIctCards.some((id) => href === id || href.endsWith(`/${id}`) || href.endsWith(`#${id}`))
}

/*
 * Draws an Idarat TSO or Identiti ICT page from its blocks.
 *
 * Nothing here is decided by a block's wording. Where a block shows is its `service` (the overview, or
 * the service it sits under); how a content block is arranged is its `layout`; and every part a block
 * holds is drawn: the layout places the parts it has a place for, and the rest follow underneath.
 */

export type WorkPageSection = WorkPage

const ViewContext = createContext<{
  photo: (key: string) => string
  partners: LogoItem[]
  /** Idarat TSO lays its picture cards out by their number; Identiti ICT always three across. */
  photoCards?: boolean
  /** Show bullet points as a bullet list instead of numbered cards. */
  bulletLists?: boolean
  /** The TSO service currently open, used to pick the picture filed under that service. */
  service?: string
}>({
  photo: tsoPhoto,
  partners: tsoClients,
  photoCards: true,
  bulletLists: false,
})

function useView() {
  return useContext(ViewContext)
}

const certs = [
  { code: 'ISO 45001', label: 'Occupational Health & Safety', logo: iso45001 },
  { code: 'ISO 14001', label: 'Environmental Management', logo: iso14001 },
  { code: 'ISO 9001', label: 'Quality Management', logo: iso9001 },
  { code: 'ISO 27001', label: 'Information Security Management', logo: iso27001 },
  { code: 'ISO 22301', label: 'Business Continuity Management', logo: iso22301 },
]

function CtaLink({ label, topic }: { label: string; topic?: string }) {
  return (
    <ContactLink className="button button-primary" intent="talk" topic={topic}>
      {label} <Arrow />
    </ContactLink>
  )
}

function Paragraphs({ paragraphs }: { paragraphs: string[] }) {
  return <>{paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</>
}

function Prose({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="hcm-prose">
      <Paragraphs paragraphs={paragraphs} />
    </div>
  )
}

function PartnerFeature({ title, paragraphs, partner }: { title: string; paragraphs: string[]; partner: WorkPartner }) {
  const [lead, ...rest] = paragraphs

  return (
    <article className="tso-partner" aria-label={partner.name || undefined}>
      <header className="tso-partner-head">
        <div className="tso-partner-intro">
          <img className="tso-partner-logo" src={partner.logo} alt={partner.logoAlt} />
          {title ? <h2>{title}</h2> : null}
          {lead ? <p>{lead}</p> : null}
        </div>
        <img className="tso-partner-badge" src={partner.badge} alt={partner.badgeAlt} />
      </header>
      {rest.length ? (
        <div className="tso-partner-copy">
          <Paragraphs paragraphs={rest} />
        </div>
      ) : null}
    </article>
  )
}

/** Brands in a row: the logo where one is set, the name otherwise. */
function BrandRow({ items }: { items: WorkBrand[] }) {
  return (
    <div className="tso-eco-chips">
      {items.map((item, index) =>
        item.logo ? (
          <span key={index} className="is-logo" title={item.name}>
            <img src={item.logo} alt={item.logoAlt ?? item.name} />
          </span>
        ) : (
          <span key={index}>{item.name}</span>
        ),
      )}
    </div>
  )
}

function Tags({ items }: { items: string[] }) {
  return <BrandRow items={items.map((name) => ({ name }))} />
}

function Brands({ groups }: { groups: WorkBrandGroup[] }) {
  if (!groups.some((group) => group.title)) return <BrandRow items={groups.flatMap((group) => group.items)} />
  return (
    <div className="tso-eco">
      {groups.map((group, index) => (
        <div key={index} className="tso-eco-group">
          {group.title ? <h3>{group.title}</h3> : null}
          <BrandRow items={group.items} />
        </div>
      ))}
    </div>
  )
}

function labeledPoint(point: string) {
  const index = point.indexOf(': ')
  if (index <= 0) return point
  return (
    <>
      <strong>{point.slice(0, index)}</strong>
      {point.slice(index)}
    </>
  )
}

function GroupList({ title, lead, groups }: { title?: string; lead?: string[]; groups: WorkGroup[] }) {
  const pictured = groups.some((group) => group.image)
  return (
    <div className="tso-cards-wrap">
      {title ? (
        <div className="tso-swipe-head">
          <h2>{title}</h2>
        </div>
      ) : null}
      {lead?.length ? (
        <div className="tso-sub-lead">
          <Paragraphs paragraphs={lead} />
        </div>
      ) : null}
      <ul className={`tso-cards is-groups${groups.length === 3 || (groups.length > 3 && pictured) ? ' is-three' : ''}${pictured ? ' is-product' : ''}`}>
        {groups.map((group, index) => (
          <li key={index} className={group.image ? 'tso-card is-product' : 'tso-card'}>
            {group.image ? (
              <div className="tso-card-media is-product">
                <img src={group.image} alt={group.imageAlt ?? ''} />
              </div>
            ) : (
              <span className="tso-card-num">{String(index + 1).padStart(2, '0')}</span>
            )}
            <div className="tso-card-body">
              {group.title ? <h3>{group.title}</h3> : null}
              {group.copy || group.paragraphs?.length ? (
                <div className="tso-card-copy">
                  {group.copy ? <p>{group.copy}</p> : null}
                  {group.paragraphs ? <Paragraphs paragraphs={group.paragraphs} /> : null}
                </div>
              ) : null}
              {group.points?.length ? (
                <ul className="tso-card-points">
                  {group.points.map((point, at) => <li key={at}>{labeledPoint(point)}</li>)}
                </ul>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

function BulletList({
  items,
  title,
  lead,
  heading: Heading = 'h3',
}: {
  items: { title: string }[]
  title?: string
  lead?: string[]
  heading?: 'h2' | 'h3'
}) {
  return (
    <div className={title ? 'tso-bullets' : 'tso-bullets is-untitled'}>
      {title ? <Heading>{title}</Heading> : null}
      <div className="tso-bullets-body">
        {lead ? <Paragraphs paragraphs={lead} /> : null}
        <ul>
          {items.map((item, index) => <li key={index}>{item.title}</li>)}
        </ul>
      </div>
    </div>
  )
}

function cardImage(
  item: WorkLine,
  photo: (key: string) => string,
  photoCards: boolean,
  service?: string,
) {
  const key = cardPhotoKey(item)
  const assigned = photoCards
    ? (service ? tsoAssignedPhoto(`${service}::${item.title}`) : undefined)
      ?? tsoAssignedPhoto(key)
      ?? tsoAssignedPhoto(item.title)
    : undefined
  if (uploadedPhoto(item.image)) return item.image
  return ictAssignedPhoto(key) ?? assigned ?? item.image ?? photo(key)
}

function Cards({
  items,
  withPhoto = false,
  title,
  lead,
  heading = 'h3',
  grid = false,
}: {
  items: WorkLine[]
  withPhoto?: boolean
  title?: string
  lead?: string[]
  heading?: 'h2' | 'h3'
  grid?: boolean
}) {
  const { photo, photoCards = true, service } = useView()
  const scroller = useRef<HTMLUListElement>(null)
  const swipe = withPhoto && items.length > 1
  const ictGrid = grid && !photoCards
  const three = grid && (items.length === 3 || ictGrid)
  const five = grid && items.length === 5 && !ictGrid
  const Heading = heading

  const move = (direction: -1 | 1) => {
    const node = scroller.current
    if (!node) return
    const card = node.querySelector<HTMLElement>('.tso-card')
    const step = (card?.offsetWidth ?? 320) + 16
    node.scrollBy({ left: step * direction, behavior: 'smooth' })
  }

  return (
    <div className={swipe ? `tso-swipe${grid ? ' is-service-grid' : ''}${three ? ' is-three' : ''}${five ? ' is-five' : ''}` : 'tso-cards-wrap'}>
      {title || swipe ? (
        <div className="tso-swipe-head">
          {title ? <Heading>{title}</Heading> : <span />}
          {swipe ? (
            <div className="work-scroll-nav tso-swipe-nav">
              <button type="button" aria-label="Previous" onClick={() => move(-1)}><Arrow dir="left" /></button>
              <button type="button" aria-label="Next" onClick={() => move(1)}><Arrow dir="right" /></button>
            </div>
          ) : null}
        </div>
      ) : null}
      {lead?.length ? (
        <div className="tso-sub-lead">
          <Paragraphs paragraphs={lead} />
        </div>
      ) : null}
      <ul ref={scroller} className={swipe ? `tso-cards is-swipe${grid ? ' is-service-grid' : ''}${three ? ' is-three' : ''}${five ? ' is-five' : ''}` : 'tso-cards'}>
        {items.map((item, index) => {
          const path = item.href?.startsWith('/') ? item.href : undefined
          const hash = !path && item.href ? item.href.replace('#', '') : undefined
          const to = path ?? (hash ? { hash } : undefined)
          const openIntroduction = Boolean(path?.startsWith('/what-we-do/tso') && !path.includes('#'))
          const isNew = isNewCard(item)
          const media = withPhoto ? (
            <div className="tso-card-media" data-curtain>
              {/* Named pictures win over CMS and stock, including duplicate titles filed under a service. */}
              <img src={cardImage(item, photo, photoCards, service)} alt={item.imageAlt ?? ''} />
              <span>{String(index + 1).padStart(2, '0')}</span>
              {isNew ? <span className="tso-card-new">New</span> : null}
            </div>
          ) : (
            <span className="tso-card-num">{String(index + 1).padStart(2, '0')}</span>
          )
          const body = (
            <div className="tso-card-body">
              <h3>
                {item.title}
                {isNew && !withPhoto ? <span className="tso-card-new">New</span> : null}
              </h3>
              {item.copy ? <p>{item.copy}</p> : null}
              {item.href && item.cta ? (
                <span className="text-link">{item.cta} <Arrow /></span>
              ) : null}
            </div>
          )
          return (
            <li key={index} className="tso-card">
              {to ? (
                <Link className="tso-card-link" to={to} preventScrollReset={!path} state={openIntroduction ? { landAtIntroduction: true } : undefined}>
                  {media}
                  {body}
                </Link>
              ) : (
                <>
                  {media}
                  {body}
                </>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/** Reasons, each with its button when it has one. */
function Reasons({ items, light }: { items: WorkLine[]; light: boolean }) {
  return (
    <WhyFeature
      light={light}
      items={items.map((item) => ({
        title: item.title,
        copy: item.copy,
        ...(item.cta && item.href ? { link: { label: item.cta, to: item.href } } : {}),
      }))}
    />
  )
}

/** Bullet points: a bullet list on Identiti ICT pages, numbered cards on Idarat TSO pages. */
function PointList({ points }: { points: string[] }) {
  const { bulletLists = false } = useView()
  const items = points.map((title) => ({ title, copy: '' }))
  return bulletLists ? <BulletList items={items} /> : <Cards items={items} />
}

/** A partner's logo and badge on their own, for a block that is not laid out as a partner feature. */
function PartnerBadge({ partner }: { partner: WorkPartner }) {
  return (
    <article className="tso-partner" aria-label={partner.name || undefined}>
      <header className="tso-partner-head">
        <div className="tso-partner-intro">
          <img className="tso-partner-logo" src={partner.logo} alt={partner.logoAlt} />
        </div>
        <img className="tso-partner-badge" src={partner.badge} alt={partner.badgeAlt} />
      </header>
    </article>
  )
}

/** Where a content block is drawn: on the overview, as the opening of a service, or inside a service. */
type Placement = 'block' | 'lead' | 'part'

/** The parts a block can hold besides its heading. A layout places some; the others follow in this order. */
type Part = 'paragraphs' | 'chips' | 'brands' | 'steps' | 'why' | 'items' | 'points' | 'groups' | 'partner'

/**
 * The inside of a content block. The layout draws the parts it has a place for and says which ones it
 * drew; every other part the block holds follows underneath, so nothing an editor adds is left out.
 */
function SectionBody({ block, placement }: { block: SectionBlock; placement: Placement }) {
  const placed = new Set<Part>()
  const title = block.title
  const paragraphs = block.paragraphs ?? []
  const prose = paragraphs.length ? <Prose paragraphs={paragraphs} /> : null
  let head: ReactNode = null

  const text = () => {
    placed.add('paragraphs')
    if (!title) return prose
    // On an overview the heading keeps its place beside the text column even when the column is empty.
    return placement === 'block' ? (
      <IntroSplit title={title}>
        {prose}
        {null}
      </IntroSplit>
    ) : (
      <IntroSplit title={title}>{prose}</IntroSplit>
    )
  }

  switch (block.layout) {
    case 'process':
      placed.add('paragraphs').add('steps')
      head = (
        <div className="tso-work">
          {title ? <h2>{title}</h2> : null}
          <Paragraphs paragraphs={paragraphs} />
          {block.steps?.length ? <Steps items={block.steps} vertical /> : null}
        </div>
      )
      break
    case 'scope':
      placed.add('paragraphs')
      head = (
        <div className="tso-scope">
          {title ? <h2>{title}</h2> : null}
          {prose}
        </div>
      )
      break
    case 'ecosystem':
      placed.add('paragraphs').add('brands')
      head = title ? (
        <IntroSplit title={title}>
          {prose}
          {block.brands?.length ? <Brands groups={block.brands} /> : null}
        </IntroSplit>
      ) : (
        <>
          {prose}
          {block.brands?.length ? <Brands groups={block.brands} /> : null}
        </>
      )
      break
    case 'steps':
    case 'steps-down':
      placed.add('paragraphs').add('steps')
      head = (
        <>
          {title ? <h2>{title}</h2> : null}
          {prose}
          {block.steps?.length ? <Steps items={block.steps} vertical={block.layout === 'steps-down'} /> : null}
        </>
      )
      break
    case 'reasons':
    case 'reasons-light':
      placed.add('paragraphs').add('why')
      head = (
        <>
          {title ? <h2>{title}</h2> : null}
          {prose}
          {block.why?.length ? <Reasons items={block.why} light={block.layout === 'reasons-light'} /> : null}
        </>
      )
      break
    case 'photo-cards':
      if (block.items?.length) {
        placed.add('paragraphs').add('items')
        head = <Cards title={title} heading="h2" lead={block.paragraphs} items={block.items} withPhoto grid />
      } else head = text()
      break
    case 'cards':
      placed.add('paragraphs').add('items')
      head = (
        <>
          {title ? <IntroSplit title={title}>{prose}</IntroSplit> : prose}
          {block.items?.length ? <Cards heading="h2" items={block.items} /> : null}
        </>
      )
      break
    case 'bullets':
      if (block.items?.length) {
        placed.add('paragraphs').add('items')
        head = <BulletList items={block.items} title={title} lead={block.paragraphs} heading="h2" />
      } else head = text()
      break
    case 'groups':
      if (block.groups?.length) {
        placed.add('paragraphs').add('groups')
        head = <GroupList title={title} lead={block.paragraphs} groups={block.groups} />
      } else head = text()
      break
    case 'partner':
      if (block.partner && paragraphs.length) {
        placed.add('paragraphs').add('partner')
        head = <PartnerFeature title={title} paragraphs={paragraphs} partner={block.partner} />
      } else head = text()
      break
    default:
      head = text()
  }

  const rest = (part: Part) => !placed.has(part)

  return (
    <>
      {head}
      {rest('chips') && block.chips?.length ? <Tags items={block.chips} /> : null}
      {rest('brands') && block.brands?.length ? <Brands groups={block.brands} /> : null}
      {rest('steps') && block.steps?.length ? <Steps items={block.steps} vertical /> : null}
      {rest('why') && block.why?.length ? <Reasons items={block.why} light /> : null}
      {rest('items') && block.items?.length ? <Cards items={block.items} /> : null}
      {block.points?.length ? <PointList points={block.points} /> : null}
      {rest('groups') && block.groups?.length ? <GroupList groups={block.groups} /> : null}
      {rest('partner') && block.partner ? <PartnerBadge partner={block.partner} /> : null}
      {block.note && !block.link && !block.cta ? <p className="tso-section-note">{block.note}</p> : null}
      {block.link || block.cta ? (
        <div className="tso-section-cta">
          {block.note ? <p>{block.note}</p> : null}
          {block.link ? (
            <Link className="button button-primary" to={block.link.to} state={block.link.to.startsWith('/what-we-do/tso') && !block.link.to.includes('#') ? { landAtIntroduction: true } : undefined}>
              {block.link.label} <Arrow />
            </Link>
          ) : null}
          {block.cta ? <CtaLink label={block.cta} /> : null}
        </div>
      ) : null}
    </>
  )
}

function Certs({ title }: { title: string }) {
  return (
    <section className="work-block">
      <h2>{title}</h2>
      <div className="about-certs">
        {certs.map((item) => (
          <article key={item.code}>
            <img src={item.logo} alt="" />
            <h3>{item.code}</h3>
            <p>{item.label}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Partners({ title, anchor }: { title: string; anchor?: string }) {
  const { partners } = useView()
  return (
    <section id={anchor} className={anchor ? 'work-block hcm-trust tso-anchor' : 'work-block hcm-trust'}>
      <h2 className="logo-strip-label">{title}</h2>
      <LogoMarquee items={partners} />
    </section>
  )
}

function CtaBand({ block, stacked = false }: { block: CtaBlock; stacked?: boolean }) {
  if (block.title || block.copy || stacked) {
    return (
      <section className="tso-cta-final">
        {block.title || block.copy ? (
          <div className="tso-cta-copy">
            {block.title ? <h2>{block.title}</h2> : null}
            {block.copy ? <p>{block.copy}</p> : null}
          </div>
        ) : null}
        <CtaLink label={block.label} />
      </section>
    )
  }

  return (
    <section className="hcm-callout tso-callout">
      <CtaLink label={block.label} />
    </section>
  )
}

/** The closing band of a service: its button carries the service as the topic of the enquiry. */
function ServiceCta({ block, topic }: { block: CtaBlock; topic: string }) {
  return (
    <section className="tso-cta-final">
      <div className="tso-cta-copy">
        {block.title ? <h2>{block.title}</h2> : null}
        {block.copy ? <p>{block.copy}</p> : null}
      </div>
      <CtaLink label={block.label.trim() || SERVICE_CTA_LABEL} topic={topic} />
    </section>
  )
}

type Intro = { title: string; profile?: CompanyProfile }

/** One block of an overview. `intro` is given to the introduction that sits beside the page title. */
function OverviewBlock({ block, pageId, intro }: { block: WorkBlock; pageId: string; intro?: Intro }) {
  switch (block.type) {
    case 'prose':
      return intro ? (
        <IntroSplit title={intro.title}>
          <Paragraphs paragraphs={block.paragraphs} />
          {intro.profile ? <CompanyProfileLink profile={intro.profile} /> : null}
        </IntroSplit>
      ) : (
        <Prose paragraphs={block.paragraphs} />
      )
    case 'stats':
      return <StatisticsBar items={block.items} label={block.title} />
    case 'certs':
      return <Certs title={block.title} />
    case 'partners':
      return <Partners title={block.title} anchor={block.anchor} />
    case 'cta':
      return <CtaBand block={block} stacked={pageId !== 'overview'} />
    case 'section':
      return (
        <section id={block.anchor} className={block.anchor ? 'work-block tso-anchor' : 'work-block'}>
          <SectionBody block={block} placement="block" />
        </section>
      )
    default:
      return null
  }
}

/** One block of a service. */
function ServiceBlock({ block, topic }: { block: WorkBlock; topic: string }) {
  switch (block.type) {
    case 'prose':
      return (
        <div className="tso-sub">
          <Prose paragraphs={block.paragraphs} />
        </div>
      )
    case 'stats':
      return <StatisticsBar items={block.items} label={block.title} />
    case 'certs':
      return <Certs title={block.title} />
    case 'partners':
      return <Partners title={block.title} anchor={block.anchor} />
    case 'cta':
      return <ServiceCta block={block} topic={topic} />
    case 'section':
      return block.id ? (
        <section id={block.anchor} className={block.anchor ? 'work-block tso-service tso-anchor' : 'work-block tso-service'}>
          <SectionBody block={block} placement="lead" />
        </section>
      ) : (
        <div id={block.anchor} className={block.anchor ? 'tso-sub tso-anchor' : 'tso-sub'}>
          <SectionBody block={block} placement="part" />
        </div>
      )
    default:
      return null
  }
}

/** A logo strip or call to action marked to share the band of the block above it. */
function joins(block: WorkBlock | undefined, above: WorkBlock | undefined): boolean {
  return Boolean(block && above && (block.type === 'cta' || block.type === 'partners') && block.join && above.type !== 'stats')
}

/** Blocks in the bands they are drawn in: a block, and the ones after it that share its band. */
function bands(blocks: WorkBlock[]): WorkBlock[][] {
  const result: WorkBlock[][] = []
  blocks.forEach((block, index) => {
    if (result.length && joins(block, blocks[index - 1])) result[result.length - 1].push(block)
    else result.push([block])
  })
  return result
}

/** Blocks that sit on the dark band. */
function isNavy(block: WorkBlock): boolean {
  return block.type === 'cta' || (block.type === 'section' && block.layout === 'reasons')
}

/** The product range sits just before the closing contact band, or at the end when a page has none. */
function placeCatalog(nodes: ReactNode[], grouped: WorkBlock[][], catalog?: boolean, current?: string) {
  if (!catalog) return nodes
  const highlight = <IctProducts key="ict-products" current={current} />
  const close = grouped.length > 0 && grouped[grouped.length - 1][0].type === 'cta'
  if (close) nodes.splice(nodes.length - 1, 0, highlight)
  else nodes.push(highlight)
  return nodes
}

function Overview({ blocks, pageId, intro, catalog }: { blocks: WorkBlock[]; pageId: string; intro: Intro; catalog?: boolean }) {
  const surfaces = createSurfaceTones()
  // The first introduction text on the page sits beside the page title, wherever other sections are added around it.
  const introUid = blocks.find((block) => block.type === 'prose')?.uid
  const grouped = bands(blocks)
  const nodes = grouped.map((band) => {
    const [first] = band
    if (first.type === 'stats') return <StatisticsBar key={first.uid} items={first.items} label={first.title} />
    return (
      <SurfaceBand key={first.uid} tone={surfaces.next(isNavy(first))}>
        {band.map((block) => (
          <OverviewBlock key={block.uid} block={block} pageId={pageId} intro={block.uid === introUid ? intro : undefined} />
        ))}
      </SurfaceBand>
    )
  })
  return <>{placeCatalog(nodes, grouped, catalog, pageId)}</>
}

function Service({ blocks, topic, catalog, pageId }: { blocks: WorkBlock[]; topic: string; catalog?: boolean; pageId: string }) {
  const surfaces = createSurfaceTones()
  const grouped = bands(blocks)
  const nodes = grouped.map((band) => {
    const [first] = band
    if (first.type === 'stats') return <StatisticsBar key={first.uid} items={first.items} label={first.title} />
    return (
      <SurfaceBand key={first.uid} tone={first.type === 'cta' ? 'navy' : surfaces.next()}>
        {band.map((block) => <ServiceBlock key={block.uid} block={block} topic={topic} />)}
      </SurfaceBand>
    )
  })
  return <>{placeCatalog(nodes, grouped, catalog, pageId)}</>
}

function ServicePreview({ block }: { block: PreviewBlock }) {
  return (
    <SurfaceBand tone="mist">
      <section className="work-block tso-service-preview">
        <IntroSplit title={block.title}>
          {block.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </IntroSplit>
        {block.chips.length || block.link ? (
          <div className="tso-preview-index">
            {block.chips.length ? (
              <ul className="tso-preview-services">
                {block.chips.map((chip, index) => (
                  <li key={index}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <strong>{chip}</strong>
                  </li>
                ))}
              </ul>
            ) : null}
            {block.link ? (
              <Link className="button button-primary" to={block.link.to} state={block.link.to.startsWith('/what-we-do/tso') && !block.link.to.includes('#') ? { landAtIntroduction: true } : undefined}>
                {block.link.label} <Arrow />
              </Link>
            ) : null}
          </div>
        ) : null}
      </section>
    </SurfaceBand>
  )
}

export default function TsoSectionView({
  section,
  topic,
  previewId,
  partners = tsoClients,
  photo = tsoPhoto,
  photoCards = true,
  bulletLists = false,
  profile,
  catalog = false,
}: {
  section: WorkPage
  /** The service to show, by its id. Without one, or with one the page does not hold, the overview shows. */
  topic?: string
  /** On the overview page: the service line whose preview to show. */
  previewId?: string
  partners?: LogoItem[]
  photo?: (key: string) => string
  photoCards?: boolean
  /** Show bullet points as a bullet list instead of numbered cards. */
  bulletLists?: boolean
  profile?: CompanyProfile
  /** ICT pages: the product range and the link to the Identiti catalog. */
  catalog?: boolean
}) {
  const view = { partners, photo, photoCards, bulletLists, service: topic }
  const services = serviceIds(section.blocks)
  const preview = previewId
    ? section.blocks.find((block): block is PreviewBlock => block.type === 'preview' && block.line === previewId)
    : undefined
  const service = topic && services.has(topic) ? section.blocks.filter((block) => ownerOf(block, services) === topic) : []
  const overview = section.blocks.filter((block) => block.type !== 'preview' && ownerOf(block, services) === '')

  return (
    <ViewContext.Provider value={view}>
      <div className={`hcm-section is-${section.id}`}>
        {preview ? (
          <>
            <ServicePreview block={preview} />
            {catalog ? <IctProducts current={section.id} /> : null}
          </>
        ) : service.length && topic ? (
          <Service blocks={service} topic={topic} catalog={catalog} pageId={section.id} />
        ) : (
          <Overview
            blocks={overview}
            pageId={section.id}
            catalog={catalog}
            intro={{ title: section.id === 'overview' ? section.title : (section.eyebrow || section.nav), profile }}
          />
        )}
      </div>
    </ViewContext.Provider>
  )
}
