import heroNetworkImage from '@/assets/sis-global-network-hero.png'
import { asset } from '@/content/images'
import type { Doc, Section } from '@/content/types'
import { industryImages } from '@/data/industryImages'
import { getIndustryPage } from '@/data/industryPages'
import { workIndustries } from '@/data/workContent'

/*
 * The industries as they ship with the website. The wording of each industry
 * lives in src/data (workContent, industryPages); this gathers it into one entry
 * per industry.
 */

const listPage = {
  uid: 'list',
  type: 'industry-list',
  eyebrow: 'What We Do',
  title: 'Industries We Serve',
  lead: 'Every sector runs on people, networks and technology — but no two sectors use them the same way. SIS Global combines human capital management, telecom technical services and ICT solutions into support shaped around the regulations, operations and pressures of your industry.',
  intro: 'Whether you run a mobile network, a hospital, a university or a national program, our three specialist businesses work together so you can deal with one partner instead of many.',
  storiesHeading: 'Real Projects Across\n*Every Sector*',
  storiesLink: 'View All Success Stories',
  ctaTitle: 'Don’t see your industry?',
  ctaCopy: 'Tell us what you need and the right specialist will get back to you.',
  ctaAction: 'Send Enquiry',
  image: asset(heroNetworkImage),
}

export const industriesDocument: Doc = {
  sections: [
    listPage,
    ...workIndustries.flatMap((listing) => {
      const page = getIndustryPage(listing.slug)
      if (!page) return []
      return [
        {
          uid: listing.slug,
          type: 'industry',
          slug: listing.slug,
          title: listing.title,
          copy: listing.copy,
          cardCta: listing.cta,
          photo: asset(industryImages[listing.slug] ?? heroNetworkImage),
          lead: page.intro[0],
          overview: page.intro[1],
          challengesTitle: page.challengesTitle,
          challengeGroups: page.challengeGroups,
          supportTitle: page.supportTitle,
          support: page.support,
          ...(page.notes ? { notes: page.notes } : {}),
          faqs: page.faqs,
          related: page.related,
          cta: page.cta,
        },
      ]
    }),
  ] as Section[],
}
