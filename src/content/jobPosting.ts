import type { Vacancy } from '@/data/vacancies'

/*
 * A vacancy as search engines read it (schema.org JobPosting). This is where a vacancy's
 * city and posting date go: job search services list them, the page itself shows the
 * location line instead.
 */

const months = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december']

const two = (value: number) => String(value).padStart(2, '0')

/** “September 2026”, “12 September 2026” or “2026-09-12” as a date search engines accept. Undefined when it is none of those. */
export function postedDate(text: string): string | undefined {
  const value = text.trim()
  const iso = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(value)
  if (iso) return Number(iso[2]) >= 1 && Number(iso[2]) <= 12 && Number(iso[3] ?? 1) >= 1 && Number(iso[3] ?? 1) <= 31 ? `${iso[1]}-${iso[2]}-${iso[3] ?? '01'}` : undefined
  const worded = /^(?:(\d{1,2})\s+)?([A-Za-z]{3,})\.?,?\s+(\d{4})$/.exec(value)
  if (!worded) return undefined
  // The month in full (September) or by its first three letters (Sep).
  const word = worded[2].toLowerCase()
  const month = months.findIndex((name) => name.startsWith(word) || name.slice(0, 3) === word)
  const day = Number(worded[1] ?? 1)
  if (month < 0 || day < 1 || day > 31) return undefined
  return `${worded[3]}-${two(month + 1)}-${two(day)}`
}

const employment: Record<string, string> = {
  'full-time': 'FULL_TIME',
  'part-time': 'PART_TIME',
  contract: 'CONTRACTOR',
  temporary: 'TEMPORARY',
  internship: 'INTERN',
}

export function jobPosting(vacancy: Vacancy, siteName: string) {
  const posted = postedDate(vacancy.posted)
  const kind = employment[vacancy.type.trim().toLowerCase()]
  const country = vacancy.location.split(',').slice(1).join(',').trim()
  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: vacancy.title,
    description: [vacancy.summary, vacancy.overview].filter(Boolean).join('\n\n'),
    ...(posted ? { datePosted: posted } : {}),
    ...(kind ? { employmentType: kind } : {}),
    hiringOrganization: { '@type': 'Organization', name: siteName, department: vacancy.unit },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        ...(vacancy.city.trim() ? { addressLocality: vacancy.city.trim() } : {}),
        ...(country ? { addressCountry: country } : {}),
      },
    },
  }
}
