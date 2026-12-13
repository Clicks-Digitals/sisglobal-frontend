import heroNetworkImage from '@/assets/sis-global-network-hero.png'
import { asset } from '@/content/images'
import type { PageSection } from '@/content/sections'
import type { Doc } from '@/content/types'

/** The contact page as it ships with the website, before anything is edited in the CMS. */
export const contactDocument: Doc<PageSection> = {
  sections: [
    {
      uid: 'hero',
      type: 'hero',
      eyebrow: 'Contact Us',
      title: 'Let’s put your plans into action',
      lead: 'Tell us what your business needs and the right specialist will get back to you.',
      image: asset(heroNetworkImage),
    },
    {
      uid: 'contact',
      type: 'contact',
      title: 'Get in touch',
      copy: 'Tell us what your business needs and the right specialist will get back to you.',
      headquartersLabel: 'Headquarters',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      email: 'info@sisglobal.com',
    },
    {
      uid: 'presence',
      type: 'presence',
      heading: 'Where you can\n*find us*',
      lead: 'Explore our locations and connect with the teams delivering SIS Global’s services across the region.',
    },
  ],
}
