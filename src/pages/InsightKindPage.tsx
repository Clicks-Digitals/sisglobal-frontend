import { Link, useNavigate } from 'react-router-dom'

import Arrow from '@/components/Arrow'
import ContactLink from '@/components/ContactLink'
import PageSubnav from '@/components/PageSubnav'
import { useInsights } from '@/content/collections'
import type { InsightItem } from '@/content/collections'
import { useImageUrl } from '@/content/store'
import { insightKindPath } from '@/data/insights'
import type { InsightKind } from '@/data/insights'

const navIds: Record<InsightKind, string> = {
  article: 'insight-articles',
  news: 'insight-news',
  story: 'insight-stories',
}

const kindOrder: InsightKind[] = ['article', 'news', 'story']

function InsightCard({ item, featured = false }: { item: InsightItem; featured?: boolean }) {
  return (
    <Link className={featured ? 'insight-tile is-featured' : 'insight-tile'} to={`/insights/${item.id}`}>
      <div className="insight-tile-media" data-curtain>
        <img src={item.picture} alt={item.pictureAlt} />
        {featured ? <span>Featured</span> : null}
      </div>
      <div className="insight-tile-body">
        <p>{item.unit} · {item.topic}</p>
        <h3>{item.title}</h3>
        <p>{item.excerpt}</p>
        <small>{item.date} · {item.read}</small>
      </div>
    </Link>
  )
}

export default function InsightKindPage({ kind: kindId }: { kind: InsightKind }) {
  const navigate = useNavigate()
  const { byKind, listFor } = useInsights()
  const copy = listFor(kindId)
  const heroImage = useImageUrl()(copy.image)
  const items = byKind(kindId)
  const featured = items[0]
  const rest = items.slice(1)
  const activeId = navIds[kindId]

  return (
    <main className="insights-page">
      <section className="about-hero" aria-labelledby="insight-kind-title">
        <div className="about-hero-visual" style={heroImage ? { backgroundImage: `url(${heroImage})` } : undefined} aria-hidden="true" />
        <div className="container about-hero-inner">
          <div className="about-hero-copy">
            <p className="eyebrow light">{copy.label}</p>
            <h1 id="insight-kind-title">{copy.title}</h1>
            <p>{copy.lead}</p>
          </div>
          <dl className="about-hero-facts">
            <div>
              <dt>{copy.label}</dt>
              <dd>{items.length}</dd>
            </div>
            <div>
              <dt>Units</dt>
              <dd>3</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>{copy.focus}</dd>
            </div>
          </dl>
        </div>
      </section>

      <PageSubnav
        items={kindOrder.map((kind) => ({ id: navIds[kind], label: listFor(kind).label }))}
        activeId={activeId}
        onSelect={(target) => {
          if (target === 'insight-articles') {
            navigate(insightKindPath.article)
            return
          }
          if (target === 'insight-news') {
            navigate(insightKindPath.news)
            return
          }
          navigate(insightKindPath.story)
        }}
      />

      <section id={activeId} className="insight-section">
        <div className="container">
          <div className="about-intro">
            <h2>{copy.label}</h2>
            <p>{copy.intro}</p>
          </div>
          <div className="insight-tile-grid">
            {featured ? <InsightCard item={featured} featured /> : null}
            {rest.map((item) => <InsightCard key={item.uid} item={item} />)}
          </div>
        </div>
      </section>

      <section id="insight-cta" className="about-cta">
        <div className="container">
          <h2>{copy.ctaTitle}</h2>
          <ContactLink className="button button-primary">
            {copy.ctaAction} <Arrow />
          </ContactLink>
        </div>
      </section>
    </main>
  )
}
