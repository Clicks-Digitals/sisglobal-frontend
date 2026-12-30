import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'

import homeDifferenceImage from '@/assets/home-difference.jpg'
import homeInsightsImage from '@/assets/home-insights.jpg'
import homeWorkImage from '@/assets/home-work.jpg'
import storyNovotel from '@/assets/stories/novotel.jpg'
import storySamref from '@/assets/stories/samref.jpg'
import storySheraton from '@/assets/stories/sheraton.jpg'
import homeHcmImage from '@/assets/home-hcm.jpg'
import homeIctImage from '@/assets/home-ict.jpg'
import homeTsoImage from '@/assets/home-tso.jpg'
import Arrow from '@/components/Arrow'
import DifferenceSection from '@/components/DifferenceSection'
import LogoMarquee from '@/components/LogoMarquee'
import { logosFor } from '@/components/sections/PageSections'
import Rich from '@/content/Rich'
import { useIndustries, useInsights, type IndustryCard } from '@/content/collections'
import type {
  HomeAboutSection,
  HomeDifferenceSection,
  HomeHeroSection,
  HomeSplitSection,
  HomeStoriesSection,
} from '@/content/sections'
import { cmsPhoto, preferredPhoto } from '@/content/images'
import { useImageUrl } from '@/content/store'
import { techPartners } from '@/data/techPartners'
import { prefersReducedMotion } from '@/lib/motion'

const heroVideoSrc = '/videos/home-hero.mp4?v=15'
const heroPosterSrc = '/videos/home-hero-poster.jpg?v=15'

/** Where each business begins in the hero reel: people, then field work, then the data center. */
const heroCues = [
  { key: 'hcm', at: 0 },
  { key: 'tso', at: 8.083 },
  { key: 'ict', at: 29.292 },
] as const

function unitAt(time: number) {
  let key: (typeof heroCues)[number]['key'] = 'hcm'
  for (const cue of heroCues) {
    if (time + 0.08 >= cue.at) key = cue.key
  }
  return key
}

/* The sections that exist only on the home page. */

const homeIndustrySlugs = [
  'telecommunications',
  'government',
  'energy-utilities',
  'healthcare',
  'financial-services',
  'retail-consumer',
] as const

export function HomeHero({ section }: { section: HomeHeroSection }) {
  const [searchParams] = useSearchParams()
  const [activeKey, setActiveKey] = useState('hcm')
  const [reducedMotion, setReducedMotion] = useState(prefersReducedMotion)
  const videoRef = useRef<HTMLVideoElement>(null)
  const active = section.units.find((unit) => unit.key === activeKey) ?? section.units[0]

  useEffect(() => {
    const unit = searchParams.get('unit')
    if (unit !== 'hcm' && unit !== 'tso' && unit !== 'ict') return
    const cue = heroCues.find((item) => item.key === unit)
    setActiveKey(unit)
    const video = videoRef.current
    if (video && cue && !reducedMotion) video.currentTime = cue.at
  }, [searchParams, reducedMotion])

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReducedMotion(media.matches)
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video || reducedMotion) return
    video.muted = true
    const play = video.play()
    if (play) play.catch(() => undefined)
    const follow = () => setActiveKey(unitAt(video.currentTime))
    video.addEventListener('timeupdate', follow)
    video.addEventListener('seeked', follow)
    return () => {
      video.removeEventListener('timeupdate', follow)
      video.removeEventListener('seeked', follow)
    }
  }, [reducedMotion])

  const showUnit = (key: string) => {
    const cue = heroCues.find((item) => item.key === key)
    const video = videoRef.current
    setActiveKey(key)
    if (!video || !cue || reducedMotion) return
    video.currentTime = cue.at
    const play = video.play()
    if (play) play.catch(() => undefined)
  }

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="hero" aria-labelledby="hero-title">
      <img className="hero-poster" src={heroPosterSrc} alt="" />
      {reducedMotion ? null : (
        <video
          ref={videoRef}
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          controls={false}
          poster={heroPosterSrc}
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
        >
          <source src={heroVideoSrc} type="video/mp4" />
        </video>
      )}
      <div className="container hero-content">
        <div className="hero-copy">
          <h1 id="hero-title">{active.title}</h1>
          <div className="hero-actions">
            <button className="button button-secondary" type="button" onClick={() => goTo('services')}>
              {section.action} <Arrow />
            </button>
          </div>
        </div>
      </div>
      <div className="container service-switcher" role="tablist" aria-label="SIS Global business units">
        {section.units.map((unit, index) => {
          const selected = unit.key === active.key
          return (
            <button
              key={unit.key}
              type="button"
              role="tab"
              aria-selected={selected}
              className={selected ? 'active' : ''}
              onClick={() => showUnit(unit.key)}
            >
              <span>0{index + 1}</span>
              <b>{unit.label}</b>
              <small>{unit.eyebrow}</small>
            </button>
          )
        })}
      </div>
    </section>
  )
}

const homeServiceImages: Record<string, string> = {
  hcm: homeHcmImage,
  tso: homeTsoImage,
  ict: homeIctImage,
}

export function HomeAbout({ section }: { section: HomeAboutSection }) {
  const imageUrl = useImageUrl()
  const logos = logosFor(section.logos)
  return (
    <section id="about" className="trust-section section">
      <div className="container">
        {logos ? (
          <div className="trusted-logos-block home-logo-strip">
            <h2 className="logo-strip-label">{section.logosTitle}</h2>
            <LogoMarquee items={logos} />
          </div>
        ) : null}
        <div className="about-do">
          <div className="about-do-heading">
            <h2>
              <Rich text={section.heading} />
            </h2>
            <div>
              {section.lead ? <p className="about-do-lead">{section.lead}</p> : null}
              {section.copy ? <p>{section.copy}</p> : null}
            </div>
          </div>
          <div id="services" className="service-cards">
            {section.cards.map((card) => (
              <Link key={card.key} className={`service-card service-${card.key}`} to={card.link.to}>
                <img src={cmsPhoto(imageUrl, card.image, homeServiceImages[card.key])} alt={card.image?.alt ?? ''} />
                <div className="service-card-copy">
                  <span className="service-card-label">{card.label}</span>
                  <h3>{card.title}</h3>
                  <span className="text-link">
                    {card.link.label} <Arrow />
                  </span>
                  <p>{card.copy}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function HomeDifference({ section }: { section: HomeDifferenceSection }) {
  const imageUrl = useImageUrl()
  const image = cmsPhoto(imageUrl, section.image, homeDifferenceImage) ?? homeDifferenceImage
  const industries = useIndustries()
  const homeIndustries = homeIndustrySlugs
    .map((slug) => industries.card(slug))
    .filter((industry): industry is IndustryCard => Boolean(industry))
  return (
    <section id="difference" className="difference-section section">
      <div className="container">
        <DifferenceSection
          eyebrow={section.eyebrow}
          heading={<Rich text={section.heading} />}
          image={image}
          imageAlt={section.image?.alt ?? ''}
          pillars={section.pillars}
        />
        <div id="industries" className="industry-band">
          <div className="industry-band-copy">
            <h2>{section.industriesTitle}</h2>
            <Link className="text-link" to={section.industriesLink.to}>
              {section.industriesLink.label} <Arrow />
            </Link>
          </div>
          <ul className="industry-name-list">
            {homeIndustries.map((industry) => (
              <li key={industry.uid}>
                <Link to={`/what-we-do/industries/${industry.slug}`}>{industry.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

const storyPhotos: Record<string, string> = {
  'telecom-site-delivery': storySheraton,
  'workforce-for-public-services': storySamref,
  'enterprise-ict-refresh': storyNovotel,
}

export function HomeStories({ section }: { section: HomeStoriesSection }) {
  const stories = useInsights().byKind('story')
  const featuredStory = stories[0]
  const moreStories = stories.slice(1, 3)
  const storyPicture = (story: { id: string; picture: string }) => preferredPhoto(story.picture, storyPhotos[story.id]) ?? story.picture
  return (
    <section id="cases" className="case-section section">
      <div className="container">
        <div className="cases-heading">
          {section.eyebrow ? <p className="eyebrow">{section.eyebrow}</p> : null}
          <div className="cases-lead">
            <h2>
              <Rich text={section.heading} />
            </h2>
            <div>
              {section.copy ? <p>{section.copy}</p> : null}
              <Link className="text-link" to={section.link.to}>
                {section.link.label} <Arrow />
              </Link>
            </div>
          </div>
        </div>
        <div className="case-grid">
          {featuredStory ? (
            <Link className="case-card is-featured" to={`/insights/${featuredStory.id}`}>
              <div className="case-art-wrap" data-curtain>
                <img className="case-art" src={storyPicture(featuredStory)} alt={featuredStory.pictureAlt} />
                <span>{section.featured}</span>
              </div>
              <div className="case-content">
                <span>{featuredStory.topic}</span>
                <h3>{featuredStory.title}</h3>
                <p>{featuredStory.excerpt}</p>
                <small>
                  {section.action} <Arrow />
                </small>
              </div>
            </Link>
          ) : null}
          {moreStories.map((story) => (
            <Link key={story.uid} className="case-card" data-art={story.image} to={`/insights/${story.id}`}>
              <div className="case-art-wrap" data-curtain>
                <img className="case-art" src={storyPicture(story)} alt={story.pictureAlt} />
              </div>
              <div className="case-content">
                <span>{story.topic}</span>
                <h3>{story.title}</h3>
                <p>{story.excerpt}</p>
                <small>
                  {section.action} <Arrow />
                </small>
              </div>
            </Link>
          ))}
        </div>
        <div className="trusted-logos-block home-logo-strip">
          <h2 className="logo-strip-label">{section.partnersTitle}</h2>
          <LogoMarquee items={techPartners} />
        </div>
      </div>
    </section>
  )
}

const homeSplitImages: Record<string, string> = {
  careers: homeWorkImage,
  insights: homeInsightsImage,
}

export function HomeSplit({ section }: { section: HomeSplitSection }) {
  const imageUrl = useImageUrl()
  return (
    <section className="home-split" aria-label="Careers and insights">
      {section.panes.map((pane) => (
        <Link key={pane.key} id={pane.key} className="home-split-pane" to={pane.link.to}>
          {/* Decoration unless the editor described the picture. */}
          <img
            className="home-split-photo"
            src={cmsPhoto(imageUrl, pane.image, homeSplitImages[pane.key])}
            alt={pane.image?.alt ?? ''}
            aria-hidden={pane.image?.alt ? undefined : 'true'}
          />
          <div className="home-split-copy">
            {pane.eyebrow ? <p className="eyebrow light">{pane.eyebrow}</p> : null}
            <h2>
              <Rich text={pane.heading} />
            </h2>
            {pane.copy ? <p>{pane.copy}</p> : null}
            <span className="button button-primary">
              {pane.link.label} <Arrow />
            </span>
          </div>
        </Link>
      ))}
    </section>
  )
}
