import { HomeAbout, HomeDifference, HomeHero, HomeSplit, HomeStories } from '@/components/sections/HomeSections'
import { PageSectionView } from '@/components/sections/PageSections'
import type { PageSection } from '@/content/sections'
import { useDoc } from '@/content/store'

function HomeSectionView({ section }: { section: PageSection }) {
  switch (section.type) {
    case 'home-hero':
      return <HomeHero section={section} />
    case 'home-about':
      return <HomeAbout section={section} />
    case 'home-difference':
      return <HomeDifference section={section} />
    case 'home-stories':
      return <HomeStories section={section} />
    case 'home-split':
      return <HomeSplit section={section} />
    default:
      return <PageSectionView section={section} />
  }
}

export default function HomePage() {
  const { sections } = useDoc<PageSection>('home')
  return (
    <main id="top">
      {sections.map((section) => <HomeSectionView key={section.uid} section={section} />)}
    </main>
  )
}
