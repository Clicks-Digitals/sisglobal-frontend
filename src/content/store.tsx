import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

import { defaultNavigation, defaultSettings, isHiddenPath } from '@/content/chrome'
import { defaultDocuments } from '@/content/defaults'
import { imageUrl } from '@/content/images'
import type {
  ContentBundle,
  Doc,
  ImageRef,
  MediaMap,
  Navigation,
  Section,
  SeoSettings,
  SiteChrome,
  SiteSettings,
} from '@/content/types'
import { brandForPath, brandLogos } from '@/data/brand'

/*
 * Where the website's content comes from.
 *
 * Pages read documents through `useDoc`. A document published from the CMS wins;
 * otherwise the copy that ships with the website is used. So the site keeps
 * working, unchanged, when the API is not configured or cannot be reached.
 */

export const API_URL = (import.meta.env.PROD ? 'https://sisglobal.clicksdev.com/api' : import.meta.env.VITE_API_URL)?.replace(/\/+$/, '')
const CACHE_KEY = 'sis-content'
const PREVIEW_KEY = 'sis-content-preview'
const PREVIEW_PARAM = 'cms-preview'
/** How long a first visit waits for the API before showing the built-in content. */
const FIRST_LOAD_TIMEOUT = 3000
/** How long the API may take to answer before the request counts as failed. */
const REQUEST_TIMEOUT = 10000
/** A tab that comes back into view after this long checks for newer content. */
const RECHECK_AFTER = 60000

/**
 * How current the content on screen is.
 *
 * - `checking`: what is shown (a copy kept from the last visit, or the built-in content) has not
 *   been confirmed by the API yet. Fine for showing, not for deciding that something is gone.
 * - `fresh`: the API answered, and this is what it sent.
 * - `failed`: the API could not be reached. What is shown is the best copy there is.
 * - `built-in`: no API is configured, so the content that ships with the website is all there is.
 */
export type ContentStatus = 'checking' | 'fresh' | 'failed' | 'built-in'

type ContentState = {
  documents: Record<string, Doc>
  media: MediaMap
  /** Site-wide settings saved in the CMS. Empty until something is saved there. */
  site: SiteChrome
  /** An editor is looking at drafts. */
  preview: boolean
  status: ContentStatus
}

const nothingSaved: SiteChrome = {}
const nothingHidden: readonly string[] = []
const empty: ContentState = { documents: {}, media: {}, site: nothingSaved, preview: false, status: 'built-in' }

const ContentContext = createContext<ContentState>(empty)

function readCache(): ContentBundle | null {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY)
    return raw ? (JSON.parse(raw) as ContentBundle) : null
  } catch {
    return null
  }
}

function writeCache(bundle: ContentBundle) {
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(bundle))
  } catch {
    // Storage is full or blocked. The next visit simply loads from the API again.
  }
}

/** A preview key arrives once in the address, then lives only in this tab. */
function takePreviewToken(): string | null {
  try {
    const url = new URL(window.location.href)
    const fromAddress = url.searchParams.get(PREVIEW_PARAM)
    if (fromAddress) {
      window.sessionStorage.setItem(PREVIEW_KEY, fromAddress)
      url.searchParams.delete(PREVIEW_PARAM)
      window.history.replaceState(window.history.state, '', url)
    }
    return window.sessionStorage.getItem(PREVIEW_KEY)
  } catch {
    return null
  }
}

function leavePreview() {
  try {
    window.sessionStorage.removeItem(PREVIEW_KEY)
  } catch {
    // Nothing to clear.
  }
  window.location.reload()
}

async function fetchBundle(path: string, init?: RequestInit): Promise<ContentBundle> {
  // An API that never answers must not leave pages waiting for ever.
  const control = new AbortController()
  const timer = window.setTimeout(() => control.abort(), REQUEST_TIMEOUT)
  try {
    const response = await fetch(`${API_URL}${path}`, { ...init, signal: control.signal })
    if (!response.ok) throw new Error(String(response.status))
    return (await response.json()) as ContentBundle
  } finally {
    window.clearTimeout(timer)
  }
}

function PreviewBar({ expired }: { expired: boolean }) {
  return (
    <div className="content-preview-bar" role="status">
      <span>
        {expired
          ? 'This preview has expired, so you are seeing the live site. Open Preview again from the CMS.'
          : 'Draft preview. Only you can see this until it is published.'}
      </span>
      <button type="button" onClick={leavePreview}>
        {expired ? 'Dismiss' : 'Exit preview'}
      </button>
    </div>
  )
}

export function ContentProvider({ children }: { children: ReactNode }) {
  const [previewToken] = useState(() => (API_URL ? takePreviewToken() : null))
  const [cached] = useState(() => (API_URL && !previewToken ? readCache() : null))
  const [bundle, setBundle] = useState<ContentBundle | null>(cached)
  // Without an API there is nothing to wait for. With a cached copy, show that at once.
  const [ready, setReady] = useState(!API_URL || Boolean(cached))
  const [previewExpired, setPreviewExpired] = useState(false)
  const [status, setStatus] = useState<ContentStatus>(API_URL ? 'checking' : 'built-in')

  useEffect(() => {
    if (!API_URL) return
    let live = true
    let checkedAt = 0
    let checking = false

    const loadPublished = () =>
      // `no-cache` lets the browser reuse its copy only after the API confirms it is current.
      fetchBundle('/content/', { cache: 'no-cache' }).then((fresh) => {
        writeCache(fresh)
        if (live) setBundle((current) => (current?.version === fresh.version ? current : fresh))
      })

    const loadPreview = () =>
      fetchBundle('/preview/content/', {
        cache: 'no-store',
        headers: { Authorization: `Preview ${previewToken}` },
      }).then(
        (draft) => {
          if (live) setBundle(draft)
        },
        () => {
          if (live) setPreviewExpired(true)
          return loadPublished()
        },
      )

    const check = (first: boolean) => {
      if (checking) return
      checking = true
      const finish = (result: ContentStatus) => {
        checking = false
        checkedAt = Date.now()
        if (!live) return
        // A later check that fails leaves the confirmed content in place.
        setStatus((current) => (result === 'failed' && current === 'fresh' ? current : result))
        setReady(true)
      }
      ;(first && previewToken ? loadPreview() : loadPublished()).then(
        () => finish('fresh'),
        () => finish('failed'),
      )
    }

    check(true)
    // A preview is worth waiting for; a normal visit falls back to the built-in content.
    const timer = previewToken ? 0 : window.setTimeout(() => live && setReady(true), FIRST_LOAD_TIMEOUT)

    // A tab left open picks up what was published meanwhile when it is looked at again.
    const recheck = () => {
      if (previewToken || document.visibilityState !== 'visible') return
      if (Date.now() - checkedAt >= RECHECK_AFTER) check(false)
    }
    document.addEventListener('visibilitychange', recheck)

    return () => {
      live = false
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', recheck)
    }
  }, [previewToken])

  const value = useMemo<ContentState>(
    () =>
      bundle
        ? {
            documents: bundle.documents,
            media: bundle.media,
            site: bundle.site ?? nothingSaved,
            preview: Boolean(previewToken) && !previewExpired,
            status,
          }
        : { ...empty, status },
    [bundle, previewToken, previewExpired, status],
  )

  if (!ready) return null

  return (
    <ContentContext.Provider value={value}>
      {children}
      {previewToken ? <PreviewBar expired={previewExpired} /> : null}
    </ContentContext.Provider>
  )
}

/** A document's sections: the published version if there is one, otherwise the built-in copy. */
export function useDoc<S extends Section = Section>(key: string): Doc<S> {
  const { documents } = useContext(ContentContext)
  return (documents[key] ?? defaultDocuments[key]) as Doc<S>
}

/** Looks documents up by key, for pages that choose their document from the address. */
export function useDocLookup() {
  const { documents } = useContext(ContentContext)
  return useCallback((key: string): Doc | undefined => documents[key] ?? defaultDocuments[key], [documents])
}

/** Turns a picture stored in content into an address the browser can load. */
export function useImageUrl() {
  const { media } = useContext(ContentContext)
  return useCallback((ref: ImageRef | null | undefined) => imageUrl(ref, media), [media])
}

/** The header and footer menus: as saved in the CMS, otherwise the website's own. */
export function useNavigation(): Navigation {
  return useContext(ContentContext).site.navigation ?? defaultNavigation
}

/** The site's name, description and contact details: as saved in the CMS, otherwise the website's own. */
export function useSettings(): SiteSettings {
  return useContext(ContentContext).site.settings ?? defaultSettings
}

/** Search engine settings and redirects. Undefined until they are saved in the CMS. */
export function useSeo(): SeoSettings | undefined {
  return useContext(ContentContext).site.seo
}

/** How current the content is: see `ContentStatus`. */
export function useContentStatus(): ContentStatus {
  return useContext(ContentContext).status
}

/**
 * Whether the content is the last word on what exists. Until it is, a page that cannot find
 * its entry, an address that looks hidden and a redirect that seems to apply must all wait:
 * the copy kept from an earlier visit may be out of date.
 */
export function useContentSettled(): boolean {
  return useContext(ContentContext).status !== 'checking'
}

/** Whether an editor is previewing drafts. */
export function useIsPreview(): boolean {
  return useContext(ContentContext).preview
}

/** Tells whether an address has been taken off the website in the CMS. */
export function useIsHidden() {
  const hidden = useContext(ContentContext).site.hidden ?? nothingHidden
  return useCallback((path: string) => hidden.length > 0 && isHiddenPath(path, hidden), [hidden])
}

/** The logo for a page: the business unit's own under What We Do, otherwise the site's (which the CMS can replace). */
export function useBrand(pathname: string): { src: string; alt: string } {
  const { site, media } = useContext(ContentContext)
  const brand = brandForPath(pathname)
  if (brand !== brandLogos.sis || !site.settings) return brand
  const { logo, siteName } = site.settings.general
  return { src: imageUrl(logo, media) ?? brand.src, alt: siteName || brand.alt }
}
