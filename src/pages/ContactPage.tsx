import PageSections from '@/components/sections/PageSections'
import type { PageSection } from '@/content/sections'
import { useDoc } from '@/content/store'

export default function ContactPage() {
  const { sections } = useDoc<PageSection>('contact')
  return (
    <main className="contact-page">
      <PageSections sections={sections} titleId="contact-title" />
    </main>
  )
}
