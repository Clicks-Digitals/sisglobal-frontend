import { Link, useNavigate, useParams } from 'react-router-dom'

import Arrow from '@/components/Arrow'
import Missing from '@/components/ContentWait'
import ContactLink from '@/components/ContactLink'
import PageSubnav from '@/components/PageSubnav'
import { useInsights } from '@/content/collections'
import { insightKindPath } from '@/data/insights'

function splitBody(body: string[]) {
  const [lead = '', ...rest] = body
  if (rest.length < 2) return { lead, before: rest, quote: '', after: [] as string[] }

  const quote = rest[Math.min(1, rest.length - 1)]
  const quoteAt = rest.indexOf(quote)
  return {
    lead,
    before: rest.slice(0, quoteAt),
    quote,
    after: rest.slice(quoteAt + 1),
  }
}

export default function InsightDetailPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const insights = useInsights()
  const insight = insights.get(id)

  if (!insight) return <Missing to={insightKindPath.article} />

  const related = insights.related(insight)
  const kind = insights.listFor(insight.kind)
  const { lead, before, quote, after } = splitBody(insight.body)

  return (
    <main className="insight-detail-page">
      <section className="about-hero" aria-labelledby="insight-title">
        <div className="about-hero-visual" style={{ backgroundImage: `url(${insight.picture})` }} aria-hidden="true" />
        <div className="container about-hero-inner">
          <div className="about-hero-copy">
            <p className="eyebrow light">{insight.unit} · {insight.topic}</p>
            <h1 id="insight-title">{insight.title}</h1>
            <p>{insight.excerpt}</p>
          </div>
          <dl className="about-hero-facts">
            <div>
              <dt>Published</dt>
              <dd>{insight.date}</dd>
            </div>
            <div>
              <dt>Read</dt>
              <dd>{insight.read}</dd>
            </div>
            <div>
              <dt>Type</dt>
              <dd>{kind?.label}</dd>
            </div>
          </dl>
        </div>
      </section>

      <PageSubnav
        items={[
          { id: 'insight-articles', label: 'Articles' },
          { id: 'insight-news', label: 'News' },
          { id: 'insight-stories', label: 'Success Stories' },
        ]}
        activeId={insight.kind === 'article' ? 'insight-articles' : insight.kind === 'news' ? 'insight-news' : 'insight-stories'}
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

      <article id="insights" className="insight-article">
        <div className="container insight-article-layout">
          <div className="insight-article-main">
            <p className="insight-article-kicker">{kind?.label} · {insight.unit}</p>
            <p className="insight-lead">{lead}</p>

            <figure className="insight-figure">
              <div className="insight-figure-media" data-curtain >
                <img src={insight.picture} alt={insight.pictureAlt} />
              </div>
              <figcaption>{insight.unit} · {insight.topic}</figcaption>
            </figure>

            {before.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            {quote ? <blockquote className="insight-pull">{quote}</blockquote> : null}
            {after.map((paragraph, index) => <p key={`after-${index}`}>{paragraph}</p>)}
          </div>

          <aside className="insight-aside">
            <div className="insight-aside-card">
              <h2>In this piece</h2>
              <dl>
                <div>
                  <dt>Published</dt>
                  <dd>{insight.date}</dd>
                </div>
                <div>
                  <dt>Reading Time</dt>
                  <dd>{insight.read}</dd>
                </div>
                <div>
                  <dt>Unit</dt>
                  <dd>{insight.unit}</dd>
                </div>
                <div>
                  <dt>Topic</dt>
                  <dd>{insight.topic}</dd>
                </div>
              </dl>
            </div>
            <div className="insight-aside-card insight-aside-cta">
              <h2>Talk to the team</h2>
              <p>If this is relevant to a live programme, we can walk through how SIS Global would approach it.</p>
              <ContactLink className="button button-primary">
                Contact Us <Arrow />
              </ContactLink>
            </div>
          </aside>
        </div>
      </article>

      {related.length ? (
        <section className="insight-section">
          <div className="container">
            <div className="about-intro">
              <h2>More {kind?.label.toLowerCase()}</h2>
              <p>Continue reading from the same desk.</p>
            </div>
            <div className="insight-tile-grid is-related">
              {related.map((item) => (
                <Link key={item.uid} className="insight-tile" to={`/insights/${item.id}`}>
                  <div className="insight-tile-media" data-curtain >
                    <img src={item.picture} alt={item.pictureAlt} />
                  </div>
                  <div className="insight-tile-body">
                    <p>{item.unit} · {item.topic}</p>
                    <h3>{item.title}</h3>
                    <small>{item.date} · {item.read}</small>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="about-cta">
        <div className="container">
          <h2>Discuss your project with SIS Global</h2>
          <ContactLink className="button button-primary">
            Contact Us <Arrow />
          </ContactLink>
        </div>
      </section>
    </main>
  )
}
