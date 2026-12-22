import caseIct from '@/assets/case-ict.jpg'
import caseTelecom from '@/assets/case-telecom.jpg'
import caseWorkforce from '@/assets/case-workforce.jpg'
import hcmHero from '@/assets/hcm-heroes/overview.webp'
import hcmSearchHero from '@/assets/hcm-heroes/search-selection.webp'
import hcmServicesHero from '@/assets/hcm-heroes/hcm-services.webp'
import hcmIdaratHero from '@/assets/hcm-heroes/my-idarat.webp'
import ictHero from '@/assets/ict-heroes/overview.webp'
import ictSolutionsHero from '@/assets/ict-heroes/solutions-services.webp'
import ictProductsHero from '@/assets/ict-heroes/products-supply.webp'
import ictFallbackHero from '@/assets/ict-hero.jpg'
import tsoHero from '@/assets/tso-hero.jpg'
import hcmEmployee from '@/assets/hcm-services/employee.webp'
import hcmGovernment from '@/assets/hcm-services/government.webp'
import hcmOffboarding from '@/assets/hcm-services/offboarding.webp'
import hcmPayroll from '@/assets/hcm-services/payroll.webp'
import hcmWorkforce from '@/assets/hcm-services/workforce.webp'
import heroNetworkImage from '@/assets/sis-global-network-hero.png'
import type { InsightImage } from '@/data/insights'

/*
 * Pictures the website falls back on when an entry has none of its own. The
 * built-in content assigns these same pictures, so the CMS shows what is on the
 * page and lets it be replaced.
 */

export const insightStock: Record<InsightImage, string> = {
  workforce: caseWorkforce,
  telecom: caseTelecom,
  ict: caseIct,
  network: heroNetworkImage,
}

/** The header picture of each business's pages. */
export const unitHero = {
  hcm: hcmHero,
  tso: tsoHero,
  ict: ictHero,
}

/** Header pictures named for each HCM page. */
export const hcmHeroes: Record<string, string> = {
  overview: hcmHero,
  'search-selection': hcmSearchHero,
  'hcm-services': hcmServicesHero,
  'my-idarat': hcmIdaratHero,
}

/** Header pictures named for the ICT overview family. How We Deliver keeps the previous ICT hero. */
export const ictPageHeroes: Record<string, string> = {
  overview: ictHero,
  'solutions-services': ictSolutionsHero,
  'products-supply': ictProductsHero,
  'how-we-deliver': ictFallbackHero,
}

/** Pictures of the HCM service cards, by the service's built-in title. */
export const hcmServicePhotos: Record<string, string> = {
  'Employee Administration': hcmEmployee,
  'Payroll, Compensation & Benefits': hcmPayroll,
  'Government Relations, Compliance & Employee Mobility': hcmGovernment,
  'Workforce Management': hcmWorkforce,
  'Offboarding & Final Settlement': hcmOffboarding,
}

export const hcmServiceFallback = caseWorkforce
