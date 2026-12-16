import caseIct from '@/assets/case-ict.jpg'
import caseTelecom from '@/assets/case-telecom.jpg'
import caseWorkforce from '@/assets/case-workforce.jpg'
import hcmHero from '@/assets/hcm-hero.jpg'
import ictHero from '@/assets/ict-hero.jpg'
import tsoHero from '@/assets/tso-hero.jpg'
import hcmEmployee from '@/assets/hcm-services/employee.jpg'
import hcmGovernment from '@/assets/hcm-services/government.jpg'
import hcmOffboarding from '@/assets/hcm-services/offboarding.jpg'
import hcmPayroll from '@/assets/hcm-services/payroll.jpg'
import hcmWorkforce from '@/assets/hcm-services/workforce.jpg'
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

/** Pictures of the HCM service cards, by the service's built-in title. */
export const hcmServicePhotos: Record<string, string> = {
  'Employee Administration': hcmEmployee,
  'Payroll, Compensation & Benefits': hcmPayroll,
  'Government Relations, Compliance & Employee Mobility': hcmGovernment,
  'Workforce Management': hcmWorkforce,
  'Offboarding & Final Settlement': hcmOffboarding,
}

export const hcmServiceFallback = caseWorkforce
