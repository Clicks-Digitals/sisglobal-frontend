/*
 * Vercel Routing Middleware: gives every page its own <head> before it leaves the server.
 *
 * The website is a single-page app, so without this every address is served the
 * same empty index.html titled “SIS Global”. Browsers fix the head up once the app
 * runs (SiteHead), but search engines index the first copy and link previews on
 * LinkedIn, WhatsApp, X and others never run JavaScript at all.
 *
 * For each page this asks the CMS API what the head should hold (GET /api/seo/head/)
 * and writes it into index.html, with the right status: 404 for an address that is
 * not a page, and real redirects for redirects set under SEO and for hidden pages.
 * If the API is slow or down the page is served unchanged, exactly as before.
 */

const API_URL = (process.env.SEO_API_URL || 'https://sisglobal.clicksdev.com/api').replace(/\/+$/, '')
const API_TIMEOUT_MS = 2500

export const config = {
  // Pages only: not built files (anything with a dot, such as /assets/x.js or /sitemap.xml).
  matcher: ['/((?!assets/|api/|.*\\.).*)'],
}

export type Head = {
  status: number
  location?: string
  title?: string
  description?: string
  robots?: string
  canonical?: string
  ogType?: string
  ogSiteName?: string
  ogTitle?: string
  ogDescription?: string
  ogImage?: string
  ogImageAlt?: string
  twitterCard?: string
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

/** The tags for one page, marked the way SiteHead marks its own so the app takes them over in place. */
export function headTags(head: Head): string {
  const tags: string[] = []
  const meta = (attribute: 'name' | 'property', key: string, value?: string) => {
    if (value) tags.push(`<meta ${attribute}="${key}" content="${escapeHtml(value)}" data-cms />`)
  }
  tags.push(`<title>${escapeHtml(head.title || 'SIS Global')}</title>`)
  meta('name', 'description', head.description)
  meta('name', 'robots', head.robots)
  if (head.canonical) tags.push(`<link rel="canonical" href="${escapeHtml(head.canonical)}" data-cms />`)
  meta('property', 'og:type', head.ogType)
  meta('property', 'og:site_name', head.ogSiteName)
  meta('property', 'og:title', head.ogTitle)
  meta('property', 'og:description', head.ogDescription)
  meta('property', 'og:url', head.canonical)
  meta('property', 'og:image', head.ogImage)
  meta('property', 'og:image:alt', head.ogImageAlt)
  meta('name', 'twitter:card', head.twitterCard)
  return tags.join('\n    ')
}

/** index.html with the page's own head in place of the shipped <title>. */
export function withHead(html: string, head: Head): string {
  return html.replace(/<title>[\s\S]*?<\/title>/, headTags(head))
}

/** Where the app's own forwarding routes lead, or undefined for any other address. */
export function aliasFor(pathname: string): string | undefined {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  if (path === '/what-we-do') return '/what-we-do/hcm'
  if (path === '/insights') return '/insights/articles'
  if (path === '/case-studies') return '/insights/stories'
  const study = /^\/case-studies\/([^/]+)$/.exec(path)
  return study ? `/insights/${study[1]}` : undefined
}

async function fetchHead(path: string): Promise<Head | null> {
  try {
    const response = await fetch(`${API_URL}/seo/head/?path=${encodeURIComponent(path)}`, {
      signal: AbortSignal.timeout(API_TIMEOUT_MS),
      headers: { Accept: 'application/json' },
    })
    if (!response.ok) return null
    const head = (await response.json()) as Head
    return typeof head?.status === 'number' ? head : null
  } catch {
    return null
  }
}

export default async function middleware(request: Request): Promise<Response | undefined> {
  if (request.method !== 'GET' && request.method !== 'HEAD') return undefined
  const url = new URL(request.url)
  // Editors' draft previews are never indexed or shared; leave them to the app.
  if (url.searchParams.has('cms-preview')) return undefined

  // Addresses the app only forwards (see App.tsx): give search engines the move as a real redirect.
  const alias = aliasFor(url.pathname)
  if (alias) return Response.redirect(new URL(alias, url).toString() + url.search, 301)

  const head = await fetchHead(url.pathname)
  if (!head) return undefined

  if ((head.status === 301 || head.status === 302) && head.location) {
    return Response.redirect(new URL(head.location, url).toString() + url.search, head.status)
  }

  const shell = await fetch(new URL('/index.html', url))
  if (!shell.ok) return undefined
  const html = withHead(await shell.text(), head)
  return new Response(request.method === 'HEAD' ? null : html, {
    status: head.status === 404 ? 404 : 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=0, must-revalidate',
    },
  })
}
