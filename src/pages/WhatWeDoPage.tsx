import { useEffect, useRef } from 'react'
import { Link, Navigate, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'

import heroNetworkImage from '@/assets/sis-global-network-hero.png'
import caseIct from '@/assets/case-ict.jpg'
import caseTelecom from '@/assets/case-telecom.jpg'
import caseWorkforce from '@/assets/case-workforce.jpg'
import Arrow from '@/components/Arrow'
import ContactLink from '@/components/ContactLink'
import HcmSectionView, { Steps } from '@/components/HcmSectionView'
import IntroSplit from '@/components/IntroSplit'
import PageSubnav, { PageSubnavPills } from '@/components/PageSubnav'
import StatisticsBar from '@/components/StatisticsBar'
import { SurfaceBand, createSurfaceTones } from '@/components/SurfaceBand'
import TsoSectionView from '@/components/TsoSectionView'
import { companyProfile } from '@/data/companyProfiles'
import { preferredPhoto } from '@/content/images'
import { hcmHeroes, ictPageHeroes, unitHero } from '@/content/stock'
import { useWorkPages } from '@/content/work'
import { ownerOf, serviceIds } from '@/content/workBlocks'
import { hcmNav } from '@/data/hcmPages'
import { ictNav, ictOverviewNav, ictProductNav, ictSolutionNav, isIctInner, type IctSectionId } from '@/data/ictPages'
import { ictAssignedPhoto, ictPhoto } from '@/data/ictImages'
import { techPartners } from '@/data/techPartners'
import { tsoInnerNav, tsoNav, type TsoSectionId } from '@/data/tsoPages'
import { workServices } from '@/data/workContent'
import type { ServiceKey, WorkAudience, WorkService } from '@/data/workContent'

const images: Record<ServiceKey, string> = unitHero

function isService(value: string | null | undefined): value is ServiceKey {
  return value === 'tso' || value === 'hcm' || value === 'ict'
}

const gallery = [caseWorkforce, caseTelecom, caseIct, heroNetworkImage]

function AudienceRow({ audiences }: { audiences: WorkAudience[] }) {
  const scroller = useRef<HTMLDivElement>(null)
  const scrollable = audiences.length > 3

  const move = (direction: -1 | 1) => {
    const node = scroller.current
    if (!node) return
    const card = node.querySelector<HTMLElement>('.work-photo-card')
    const step = (card?.offsetWidth ?? node.clientWidth / 3) + 16
    node.scrollBy({ left: step * direction, behavior: 'smooth' })
  }

  return (
    <section className="work-block">
      <div className="work-audience-head">
        <h2>Who we serve</h2>
        {scrollable ? (
          <div className="work-scroll-nav">
            <button type="button" aria-label="Previous" onClick={() => move(-1)}><Arrow dir="left" /></button>
            <button type="button" aria-label="Next" onClick={() => move(1)}><Arrow dir="right" /></button>
          </div>
        ) : null}
      </div>
      <div ref={scroller} className={scrollable ? 'work-photo-grid is-scroll' : 'work-photo-grid'}>
        {audiences.map((audience, index) => (
          <article key={audience.title} className="work-photo-card">
            <div className="about-card-media" data-curtain >
              <img src={gallery[index % gallery.length]} alt="" />
              <span className="work-overview-index">0{index + 1}</span>
            </div>
            <div className="about-card-body">
              <h3>{audience.title}</h3>
              <p>{audience.copy}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function ServiceView({
  service,
  image,
  pillarId,
}: {
  service: WorkService
  image: string
  pillarId: string
}) {
  const isOverview = pillarId === 'overview'
  const pillar = service.pillars.find((item) => item.id === pillarId)

  const surfaces = createSurfaceTones()

  if (!isOverview && pillar) {
    return (
      <div className="work-service">
        {pillar.approach ? (
          <SurfaceBand tone={surfaces.next()}>
            <section className="work-block" style={{ marginTop: 0 }}>
              <p className="about-panel-label">How We Work</p>
              <Steps items={pillar.approach} vertical={pillar.approach.length > 4} />
            </section>
          </SurfaceBand>
        ) : null}
        {pillar.items.length ? (
          <SurfaceBand tone={surfaces.next()}>
            <section className="work-block" style={pillar.approach ? undefined : { marginTop: 0 }}>
              <p className="about-panel-label">Services</p>
              <ol className="hcm-stack">
                {pillar.items.map((item, index) => (
                  <li key={item.title}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.copy}</p>
                      {item.scope ? <p className="work-scope">{item.scope}</p> : null}
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          </SurfaceBand>
        ) : null}
        {pillar.notes ? (
          <SurfaceBand tone={surfaces.next()}>
            <section className="work-block">
              <div className="hcm-models">
                {pillar.notes.map((note, index) => (
                  <article key={note}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <p>{note}</p>
                  </article>
                ))}
              </div>
            </section>
          </SurfaceBand>
        ) : null}
      </div>
    )
  }

  return (
    <div className="work-service">
      {service.metrics.length ? (
        <StatisticsBar items={service.metrics} label={`${service.label} at a Glance`} />
      ) : null}
      {service.intro.length > 1 ? (
        <SurfaceBand tone={surfaces.next()}>
          <IntroSplit title={service.label}>
            {service.intro.slice(1).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </IntroSplit>
        </SurfaceBand>
      ) : null}

      <SurfaceBand tone={surfaces.next()}>
        <section className="work-block">
          <h2>Why {service.label}?</h2>
          <ol className="hcm-why">
            {service.reasons.map((reason, index) => (
              <li key={reason.title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{reason.title}</h3>
                  <p>{reason.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </SurfaceBand>

      <SurfaceBand tone={surfaces.next()}>
        <section id="work-offer" className="work-block">
          <h2>What we offer</h2>
          <ol className="hcm-stack">
            {service.pillars.map((item, index) => (
              <li key={item.id}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>
                    <Link className="hcm-offer-link" to={`/what-we-do/${service.key}/${item.id}`}>
                      {item.label}
                    </Link>
                  </h3>
                  <p>{item.title}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </SurfaceBand>

      {service.extra ? (
        <SurfaceBand tone={surfaces.next()}>
          <section className="work-extra">
            <div className="work-extra-media" data-curtain >
              <img src={image} alt="" />
            </div>
            <div>
              <h3>{service.extra.title}</h3>
              {service.extra.copy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {service.extra.cta ? <p className="work-extra-cta">{service.extra.cta}</p> : null}
            </div>
          </section>
        </SurfaceBand>
      ) : null}

      <SurfaceBand tone={surfaces.next()}>
        <AudienceRow audiences={service.audiences} />
      </SurfaceBand>

      <SurfaceBand tone={surfaces.next()}>
        <section className="work-block">
          <h2>Industries we serve</h2>
          <ul className="work-industries">
            {service.industries.map((industry) => (
              <li key={industry}>{industry}</li>
            ))}
          </ul>
        </section>
      </SurfaceBand>
    </div>
  )
}

export default function WhatWeDoPage() {
  const { unit, section } = useParams()
  const [searchParams] = useSearchParams()
  const fromPath = isService(unit) ? unit : null

  if (!fromPath) return <Navigate to="/what-we-do/hcm" replace />

  const pillarQuery = searchParams.get('pillar')
  if (pillarQuery && !section) {
    return <Navigate to={`/what-we-do/${fromPath}/${pillarQuery}`} replace />
  }

  // The pages of each business are part of the website's design, so an unknown one is known to be missing at once.
  const pages = fromPath === 'hcm' ? hcmNav : fromPath === 'tso' ? tsoNav : [...ictNav, ...ictOverviewNav]
  if (section && !pages.some((item) => item.id === section)) return <Navigate to={`/what-we-do/${fromPath}`} replace />

  return <WorkPage fromPath={fromPath} />
}

function WorkPage({ fromPath }: { fromPath: ServiceKey }) {
  const navigate = useNavigate()
  const location = useLocation()
  const { section, topic } = useParams()
  const work = useWorkPages()

  const selected = workServices[fromPath]
  const isHcm = fromPath === 'hcm'
  const isTso = fromPath === 'tso'
  const isIct = fromPath === 'ict'

  const hcmSection = isHcm ? work.hcm(section ?? 'overview') : null
  const tsoSection = isTso ? work.tso(section ?? 'overview') : null
  const ictSection = isIct ? work.ict(section ?? 'overview') : null
  const pillar = selected.pillars.find((item) => item.id === section)

  const pillarId = pillar?.id ?? 'overview'
  const sectionNav = [
    { id: 'overview', label: `${selected.label.replace('Idarat ', '').replace('Identiti ', '')} Overview` },
    ...selected.pillars.map((item) => ({ id: item.id, label: item.label })),
  ]

  const pageSection = tsoSection ?? ictSection ?? hcmSection
  const heroTitle = pageSection?.title ?? (pillar ? pillar.title : selected.title)
  const heroLead = pageSection?.lead ?? (pillar ? pillar.intro : selected.intro[0])
  const heroEyebrow = pageSection?.eyebrow ?? (pillar ? pillar.label : selected.label)
  const heroCta = pageSection?.cta ?? null
  const heroProposal = Boolean(tsoSection || hcmSection || ictSection)
  const tsoPreviewIds = tsoNav.filter((item) => item.id !== 'overview').map((item) => item.id)
  const ictPreviewIds = ictNav.filter((item) => item.id !== 'overview').map((item) => item.id)
  const hashId = location.hash.replace('#', '')
  const tsoPreview = isTso && tsoSection?.id === 'overview' && tsoPreviewIds.includes(hashId as TsoSectionId)
    ? hashId
    : undefined
  const ictPreview = isIct && ictSection?.id === 'overview' && ictPreviewIds.includes(hashId as IctSectionId)
    ? hashId
    : undefined
  const ictOverviewFamily = Boolean(isIct && ictSection && ictOverviewNav.some((item) => item.id === ictSection.id))
  const ictSolutionsPage = Boolean(isIct && ictSection?.id === 'solutions-services')
  const ictProductsPage = Boolean(isIct && ictSection?.id === 'products-supply')
  const ictProductLine = Boolean(isIct && ictSection && ictProductNav.some((item) => item.id === ictSection.id))
  const ictSolutionLine = Boolean(isIct && ictSection && ictSolutionNav.some((item) => item.id === ictSection.id))
  const ictAreaPills = ictProductsPage || ictProductLine
    ? ictProductNav
    : ictSolutionsPage || ictSolutionLine
      ? ictSolutionNav
      : null
  const subnavItems = isHcm ? hcmNav : isTso ? tsoNav : isIct ? ictOverviewNav : sectionNav
  const subnavActive = isHcm
    ? (hcmSection?.id ?? 'overview')
    : isTso
      ? (tsoPreview ?? tsoSection?.id ?? 'overview')
      : isIct
        ? (ictOverviewFamily
          ? (ictSection?.id ?? 'overview')
          : (ictProductLine ? 'products-supply' : 'solutions-services'))
        : pillarId
  const innerNav = isTso && tsoSection && tsoSection.id !== 'overview'
    ? tsoInnerNav[tsoSection.id]
    : undefined
  // A section's own ID in the address (…#name) opens the part of the page that holds it, then jumps to it.
  const workBlocks = (tsoSection ?? ictSection)?.blocks
  const anchorBlock = hashId && workBlocks ? workBlocks.find((block) => 'anchor' in block && block.anchor === hashId) : undefined
  const anchorOwner = anchorBlock && workBlocks ? ownerOf(anchorBlock, serviceIds(workBlocks)) : ''
  const anchorId = anchorBlock ? hashId : ''
  const activeInner = innerNav?.some((item) => item.id === hashId)
    ? hashId
    : innerNav?.some((item) => item.id === anchorOwner)
      ? anchorOwner
      : innerNav?.[0]?.id
  const ictTopic = isIctInner(ictSection?.id, topic) ? topic : undefined
  const ictPhotoKey = ictSolutionLine || ictProductLine
    ? ({
        'connectivity-overview': 'connectivity',
        'data-centers-overview': 'data-centers',
        'smart-cities-overview': 'smart-cities',
        'intelligent-ops-overview': 'intelligent-ops',
        'audiovisual-overview': 'audiovisual',
        'physical-security-overview': 'physical-security',
        'hardware-overview': 'hardware',
        'printing-overview': 'printing',
        'software-overview': 'software',
      } as Record<string, string>)[ictTopic ?? ''] || ictTopic || ictSection?.id
    : undefined
  const connectivityTopic = ictTopic
    ? ictSection?.blocks.find((block) => block.type === 'section' && block.id === ictTopic)
    : undefined
  const dedicatedHero = (ictPhotoKey ? ictAssignedPhoto(ictPhotoKey) : undefined)
    ?? (isHcm ? hcmHeroes[hcmSection?.id ?? 'overview'] : undefined)
    ?? (isIct ? ictPageHeroes[ictSection?.id ?? 'overview'] : undefined)
    ?? images[selected.key]
  // Inner ICT topics keep their own header picture. An uploaded CMS hero replaces the page header.
  const heroImage = ictTopic
    ? dedicatedHero
    : (preferredPhoto(pageSection?.image, dedicatedHero) ?? dedicatedHero)
  const shownEyebrow = ictSection?.id === 'connectivity' && connectivityTopic?.type === 'section'
    ? 'Connectivity & Network Infrastructure'
    : heroEyebrow
  const shownTitle = connectivityTopic?.type === 'section' ? connectivityTopic.title : heroTitle
  const shownLead = connectivityTopic?.type === 'section' && connectivityTopic.paragraphs?.[0]
    ? connectivityTopic.paragraphs[0]
    : heroLead
  const firstInner = useRef(true)

  const openIctPage = (path: string) => {
    if (path === location.pathname) {
      document.getElementById('work-content')?.scrollIntoView({ block: 'start' })
      return
    }
    navigate(path, { state: { landAtIntroduction: true } })
  }

  const showIntroduction = () => {
    const show = () => document.getElementById('work-content')?.scrollIntoView({ block: 'start' })
    show()
    window.setTimeout(show, 80)
    window.setTimeout(show, 320)
  }

  useEffect(() => {
    firstInner.current = true
  }, [tsoSection?.id, ictSection?.id])

  useEffect(() => {
    if (!activeInner) return
    if (firstInner.current) {
      firstInner.current = false
      return
    }
    document.getElementById('work-content')?.scrollIntoView({ block: 'start' })
  }, [activeInner])

  const previewKey = `${tsoSection?.id ?? ''}:${tsoPreview ?? ''}:${ictSection?.id ?? ''}:${ictPreview ?? ''}`
  const lastPreview = useRef<string | null>(null)
  useEffect(() => {
    const isOverviewPreview = (isTso && tsoSection?.id === 'overview') || (isIct && ictSection?.id === 'overview')
    if (!isOverviewPreview) {
      lastPreview.current = null
      return
    }
    // The first view of the overview stays on the banner.
    if (lastPreview.current === null || lastPreview.current === previewKey) {
      lastPreview.current = previewKey
      return
    }
    lastPreview.current = previewKey
    // The main TSO overview stays on the hero. Service tabs open the introduction.
    if (isTso && !tsoPreview) {
      window.scrollTo({ top: 0, left: 0 })
      return
    }
    if (tsoPreview || ictPreview) {
      showIntroduction()
      return
    }
    window.scrollTo({ top: 0, left: 0 })
  }, [isTso, isIct, tsoPreview, ictPreview, tsoSection?.id, ictSection?.id, previewKey])

  // After the tab that holds it is open (and after the page has gone to its top), go to the section.
  const inTabs = Boolean(innerNav || ictAreaPills)
  useEffect(() => {
    if (!anchorId || !inTabs) return
    const timer = window.setTimeout(() => {
      document.getElementById(anchorId)?.scrollIntoView({ block: 'start' })
    }, 160)
    return () => window.clearTimeout(timer)
  }, [anchorId, inTabs, activeInner, ictTopic, location.pathname])

  if (!isIct && topic) {
    return <Navigate to={section ? `/what-we-do/${fromPath}/${section}` : `/what-we-do/${fromPath}`} replace />
  }
  if (isIct && hashId && isIctInner(ictSection?.id, hashId) && !topic) {
    return <Navigate to={`/what-we-do/ict/${ictSection?.id}/${hashId}`} replace />
  }
  // The section sits inside one of this service's inner pages, which have addresses of their own.
  if (isIct && anchorOwner && anchorOwner !== ictTopic && isIctInner(ictSection?.id, anchorOwner)) {
    return <Navigate to={{ pathname: `/what-we-do/ict/${ictSection?.id}/${anchorOwner}`, hash: hashId }} replace />
  }
  if (isIct && topic && !ictTopic) {
    return <Navigate to={ictSection && !ictOverviewFamily ? `/what-we-do/ict/${ictSection.id}` : '/what-we-do/ict'} replace />
  }

  return (
    <main className={innerNav || ictAreaPills ? 'work-page has-tso-inner-nav' : 'work-page'}>
      <section className="about-hero" aria-labelledby="work-title">
        <div className="about-hero-visual" style={{ backgroundImage: `url(${heroImage})` }} aria-hidden="true" />
        <div className="container about-hero-inner">
          <div className="about-hero-copy">
            <p className="eyebrow light">{shownEyebrow}</p>
            <h1 id="work-title">{shownTitle}</h1>
            <p>{shownLead}</p>
            {heroCta || heroProposal ? (
              <div className="about-hero-actions">
                {heroCta ? (
                  <ContactLink className="button button-primary about-hero-cta" intent="talk">
                    {heroCta} <Arrow />
                  </ContactLink>
                ) : null}
                {heroProposal ? (
                  <ContactLink className="button button-secondary about-hero-cta" intent="proposal">
                    Request a Proposal <Arrow />
                  </ContactLink>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <PageSubnav
        className="page-subnav-work"
        label={isIct ? 'ICT pages' : `${selected.label} service lines`}
        items={subnavItems}
        activeId={subnavActive}
        onSelect={(id) => {
          if (isIct) {
            openIctPage(id === 'overview' ? '/what-we-do/ict' : `/what-we-do/ict/${id}`)
            return
          }
          if (isTso) {
            const base = `/what-we-do/${fromPath}`
            const next = id === 'overview' ? base : { pathname: base, hash: id }
            if (id === 'overview') {
              navigate(base)
              window.scrollTo({ top: 0, left: 0 })
              return
            }
            if (location.pathname === base) {
              navigate(next, { preventScrollReset: true })
              showIntroduction()
              return
            }
            navigate(next, { state: { landAtIntroduction: true } })
            return
          }
          navigate(id === 'overview' ? `/what-we-do/${fromPath}` : `/what-we-do/${fromPath}/${id}`)
        }}
        extra={
          ictAreaPills || (innerNav && activeInner) ? (
            <>
              {ictAreaPills ? (
                <PageSubnavPills
                  items={ictAreaPills.map((item) => ({ ...item, children: work.ictInnerLinks(item.id) }))}
                  label={ictProductsPage || ictProductLine ? 'Identiti ICT products' : 'Identiti ICT services'}
                  activeId={ictSolutionLine || ictProductLine ? (ictSection?.id ?? '') : ''}
                  onSelect={(id) => openIctPage(`/what-we-do/ict/${id}`)}
                  activeChildId={ictTopic}
                  onSelectChild={(id, inner) => openIctPage(`/what-we-do/ict/${id}/${inner}`)}
                />
              ) : null}
              {innerNav && activeInner ? (
                <PageSubnavPills
                  items={innerNav}
                  label={`${tsoSection?.nav} sections`}
                  activeId={activeInner}
                  onSelect={(id) => {
                    navigate({
                      pathname: location.pathname,
                      search: location.search,
                      hash: id.endsWith('-overview') ? '' : id,
                    }, { replace: true, preventScrollReset: true })
                  }}
                />
              ) : null}
            </>
          ) : null
        }
      />

      <section id="work-content" className="work-content section">
        {tsoSection ? (
          <TsoSectionView
            section={tsoSection}
            topic={activeInner}
            previewId={tsoPreview}
            profile={tsoSection.id === 'overview' && !tsoPreview ? companyProfile('tso') : undefined}
          />
        ) : ictSection ? (
          <TsoSectionView
            section={ictSection}
            topic={ictTopic}
            previewId={ictPreview}
            partners={techPartners}
            photo={ictPhoto}
            photoCards={false}
            bulletLists
            catalog={ictSection.id === 'overview' || ictProductsPage || ictProductLine}
            profile={ictSection.id === 'overview' && !ictPreview ? companyProfile('ict') : undefined}
          />
        ) : hcmSection ? (
          <HcmSectionView
            section={hcmSection}
            image={images.hcm}
            profile={hcmSection.id === 'overview' ? companyProfile('hcm') : undefined}
          />
        ) : (
          <ServiceView service={selected} image={images[selected.key]} pillarId={pillarId} />
        )}
      </section>
      {tsoSection || ictSection ? null : hcmSection?.close ? (
        <section className="about-cta">
          <div className="container">
            <h2>{hcmSection.close.title}</h2>
            {hcmSection.close.copy ? <p className="work-cta-copy">{hcmSection.close.copy}</p> : null}
            <ContactLink className="button button-primary" intent="talk">
              {hcmSection.close.cta} <Arrow />
            </ContactLink>
          </div>
        </section>
      ) : !hcmSection ? (
        <section className="about-cta">
          <div className="container">
            <h2>{selected.cta.title}</h2>
            <p className="work-cta-copy">{selected.cta.copy}</p>
            <ContactLink className="button button-primary" intent="talk">
              {selected.cta.label} <Arrow />
            </ContactLink>
          </div>
        </section>
      ) : null}
    </main>
  )
}
