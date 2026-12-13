import { Link } from 'react-router-dom'

import Arrow from '@/components/Arrow'
import ContactLink from '@/components/ContactLink'
import Rich from '@/content/Rich'
import { useIndustries, useInsights } from '@/content/collections'
import { globalLocations } from '@/data/locations'

export default function IndustriesPage() {
  const stories = useInsights().byKind('story')
  const { page, heroImage, list } = useIndustries()
  return (
    <main className="work-page">
      <section className="about-hero" aria-labelledby="industries-title">
        <div className="about-hero-visual" style={{ backgroundImage: `url(${heroImage})` }} aria-hidden="true" />
        <div className="container about-hero-inner">
          <div className="about-hero-copy">
            <p className="eyebrow light">{page.eyebrow}</p>
            <h1 id="industries-title">{page.title}</h1>
            <p>{page.lead}</p>
          </div>
          <dl className="about-hero-facts">
            <div>
              <dt>Industries</dt>
              <dd>{list.length}</dd>
            </div>
            <div>
              <dt>Capabilities</dt>
              <dd>3</dd>
            </div>
            <div>
              <dt>Countries</dt>
              <dd>{globalLocations.length}+</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="work-content section">
        <div className="container">
          <p className="industries-lead">{page.intro}</p>
          <div className="about-card-grid">
            {list.map((industry) => (
              <Link key={industry.uid} className="about-card" to={`/what-we-do/industries/${industry.slug}`}>
                <div className="about-card-media" data-curtain>
                  <img src={industry.picture} alt={industry.pictureAlt} />
                </div>
                <div className="about-card-body">
                  <h3>{industry.title}</h3>
                  <p>{industry.copy}</p>
                  <span className="text-link">
                    {industry.cta} <Arrow />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="industries-projects section">
        <div className="container">
          <div className="cases-heading">
            <div className="cases-lead">
              <h2><Rich text={page.storiesHeading} /></h2>
              <Link className="text-link" to="/insights/stories">
                {page.storiesLink} <Arrow />
              </Link>
            </div>
          </div>
          <div className="industries-project-grid">
            {stories.map((story) => (
              <Link key={story.uid} className="case-card" to={`/insights/${story.id}`}>
                <div className="case-art-wrap" data-curtain>
                  <img className="case-art" src={story.picture} alt={story.pictureAlt} />
                </div>
                <div className="case-content">
                  <span>{story.topic}</span>
                  <h3>{story.title}</h3>
                  <p>{story.excerpt}</p>
                  <small>Read Story <Arrow /></small>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="about-cta industries-cta">
        <div className="container">
          <h2>{page.ctaTitle}</h2>
          <p>{page.ctaCopy}</p>
          <ContactLink className="button button-primary">
            {page.ctaAction} <Arrow />
          </ContactLink>
        </div>
      </section>
    </main>
  )
}
