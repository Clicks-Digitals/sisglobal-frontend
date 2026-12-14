import caseIct from '@/assets/case-ict.jpg'
import caseTelecom from '@/assets/case-telecom.jpg'
import caseWorkforce from '@/assets/case-workforce.jpg'
import homeDifference from '@/assets/home-difference.jpg'
import homeCareersImage from '@/assets/home-careers.jpg'
import homeInsightsImage from '@/assets/home-insights.jpg'
import heroNetworkImage from '@/assets/sis-global-network-hero.png'
import { asset } from '@/content/images'
import type { PageSection } from '@/content/sections'
import type { Doc } from '@/content/types'
import { homeStats } from '@/data/stats'

/** The home page as it ships with the website, before anything is edited in the CMS. */
export const homeDocument: Doc<PageSection> = {
  sections: [
    {
      uid: 'hero',
      type: 'home-hero',
      image: asset(heroNetworkImage),
      action: 'Explore Our Services',
      units: [
        { key: 'hcm', label: 'Idarat HCM', eyebrow: 'Human Capital Management', title: 'People operations that move with your business' },
        { key: 'tso', label: 'Idarat TSO', eyebrow: 'Technical Services & Operations', title: 'Expert operations, delivered on the ground' },
        { key: 'ict', label: 'Identiti ICT', eyebrow: 'ICT Infrastructure', title: 'Infrastructure built for what is next' },
      ],
    },
    {
      uid: 'about',
      type: 'home-about',
      logosTitle: 'Trusted by Leading Organizations',
      logos: 'home',
      heading: 'Who we are,\n*and what we do*',
      lead: 'Headquartered in Riyadh. Trusted across the region.',
      copy: 'SIS Global turns complex business needs into practical solutions through three specialized businesses and one accountable partner.',
      cards: [
        {
          key: 'hcm',
          label: 'Idarat HCM',
          title: 'Build Stronger Teams',
          copy: 'Find the right talent and simplify HR operations with recruitment, payroll and workforce management built around your business.',
          link: { label: 'Explore', to: '/what-we-do/hcm' },
          image: asset(caseWorkforce),
        },
        {
          key: 'tso',
          label: 'Idarat TSO',
          title: 'Keep Your Network Performing',
          copy: 'Build, maintain and optimize your telecom networks with expert engineering, field services and coordinated logistics support.',
          link: { label: 'Explore', to: '/what-we-do/tso' },
          image: asset(caseTelecom),
        },
        {
          key: 'ict',
          label: 'Identiti ICT',
          title: 'Put Technology to Work',
          copy: 'Connect, protect and automate your business with integrated ICT solutions and technology supply, from design to ongoing support.',
          link: { label: 'Explore', to: '/what-we-do/ict' },
          image: asset(caseIct),
        },
      ],
    },
    { uid: 'glance', type: 'stats', label: 'SIS at a Glance', items: homeStats.map((item) => ({ ...item })) },
    {
      uid: 'difference',
      type: 'home-difference',
      eyebrow: 'What Sets Us Apart',
      heading: 'The Expertise You Need. *The Accountability You Expect.*',
      image: asset(homeDifference),
      pillars: [
        {
          title: 'Quality & Operational Excellence',
          copy: 'Experienced teams, standardized processes and ISO-certified management systems, with quality and safety built into every stage.',
        },
        {
          title: 'Integrity & Accountability',
          copy: 'Transparent communication, clear ownership and dependable execution. We stand behind every commitment we make.',
        },
        {
          title: 'Commitment to Your Success',
          copy: 'We align our expertise and services with your business priorities to solve operational challenges and create lasting value.',
        },
      ],
      industriesTitle: 'Expertise across industries',
      industriesLink: { label: 'Explore Industries', to: '/what-we-do/industries' },
    },
    {
      uid: 'stories',
      type: 'home-stories',
      eyebrow: 'Success Stories',
      heading: 'Projects that\n*deliver impact*',
      copy: 'Discover how we help operators, enterprises and public-sector organizations turn complex challenges into measurable results.',
      link: { label: 'View Success Stories', to: '/insights/stories' },
      featured: 'Featured',
      action: 'Read Story',
      partnersTitle: 'Established Technology Partners',
    },
    {
      uid: 'presence',
      type: 'presence',
      heading: 'Where you can\n*find us*',
      lead: 'Explore our locations and connect with the teams delivering SIS Global’s services across the region.',
    },
    {
      uid: 'split',
      type: 'home-split',
      panes: [
        {
          key: 'careers',
          eyebrow: 'Work With Us',
          heading: 'Build what’s next\n*with us*',
          copy: 'Find your next opportunity. Explore our open vacancies.',
          link: { label: 'Explore Vacancies', to: '/vacancies' },
          image: asset(homeCareersImage),
        },
        {
          key: 'insights',
          eyebrow: 'News & Insights',
          heading: 'News &\n*Insights*',
          copy: 'Articles, news and success stories in one place.',
          link: { label: 'View All', to: '/insights' },
          image: asset(homeInsightsImage),
        },
      ],
    },
    {
      uid: 'cta',
      type: 'cta',
      title: 'Let’s put your plans into action',
      copy: 'Tell us what your business needs and the right specialist will get back to you.',
      action: 'Contact Us',
    },
  ],
}
