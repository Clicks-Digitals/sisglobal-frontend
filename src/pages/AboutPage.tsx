import PageSections from '@/components/sections/PageSections'
import type { PageSection } from '@/content/sections'
import { useDoc } from '@/content/store'

export default function AboutPage() {
  const { sections } = useDoc<PageSection>('about')

  return (
    <main className="about-page">
      <PageSections sections={sections} titleId="about-title" />
    </main>
  )
}
