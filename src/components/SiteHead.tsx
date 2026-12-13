import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

import { defaultSettings } from '@/content/chrome'
import { useImageUrl, useIsHidden, useIsPreview, useSeo, useSettings } from '@/content/store'

/*
 * Keeps the page's <head> in step with what is saved in the CMS: the title and
 * description, how the page looks when shared, whether search engines may list
 * it, the browser icon, and the analytics tags.
 *
 * Nothing is touched until SEO or Settings are saved in the CMS, so the head
 * stays exactly as the website ships it.
 */

const MARK = 'data-cms'
const ANALYTICS_ID = /^G-[A-Z0-9]{4,20}$/
const TAG_MANAGER_ID = /^GTM-[A-Z0-9]{4,12}$/

function setMeta(attribute: 'name' | 'property', key: string, content: string | undefined) {
  const selector = `meta[${attribute}="${key}"]`
  let tag = document.head.querySelector<HTMLMetaElement>(selector)
  if (!content) {
    if (tag?.hasAttribute(MARK)) tag.remove()
    return
  }
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attribute, key)
    tag.setAttribute(MARK, '')
    document.head.appendChild(tag)
  }
  tag.content = content
}

function setCanonical(href: string | undefined) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!href) {
    if (link?.hasAttribute(MARK)) link.remove()
    return
  }
  if (!link) {
    link = document.createElement('link')
    link.rel = 'canonical'
    link.setAttribute(MARK, '')
    document.head.appendChild(link)
  }
  link.href = href
}

function addScript(id: string, build: (script: HTMLScriptElement) => void) {
  if (document.getElementById(id)) return
  const script = document.createElement('script')
  script.id = id
  build(script)
  document.head.appendChild(script)
}

// The icon the website ships with, to go back to when the CMS one is taken away.
let builtInIcon: { href: string; type: string | null } | null = null

function setIcon(href: string | undefined) {
  const link = document.head.querySelector<HTMLLinkElement>('link[rel="icon"]')
  if (!link) return
  if (!builtInIcon) builtInIcon = { href: link.getAttribute('href') ?? '', type: link.getAttribute('type') }
  if (href) {
    link.removeAttribute('type')
    link.href = href
  } else if (link.getAttribute('href') !== builtInIcon.href) {
    link.href = builtInIcon.href
    if (builtInIcon.type) link.setAttribute('type', builtInIcon.type)
  }
}

export default function SiteHead() {
  const { pathname } = useLocation()
  const seo = useSeo()
  const settings = useSettings()
  const imageUrl = useImageUrl()
  const isHidden = useIsHidden()
  const preview = useIsPreview()

  const { siteName } = settings.general
  const iconUrl = imageUrl(settings.general.favicon)
  const analyticsId = settings.integrations?.analyticsId ?? ''
  const tagManagerId = settings.integrations?.tagManagerId ?? ''

  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
    const page = seo?.pages[path]
    const title = page?.title ? `${page.title}${seo?.global.titleSuffix ?? ''}` : siteName
    if (document.title !== title) document.title = title
    if (!seo) {
      // A website name saved under Settings reaches shared links before any SEO setting is saved.
      const named = siteName !== defaultSettings.general.siteName ? siteName : undefined
      setMeta('property', 'og:site_name', named)
      setMeta('property', 'og:title', named)
      return
    }

    const description = page?.description || seo.global.description
    const image = imageUrl(page?.image) ?? imageUrl(seo.global.image)
    const address = page?.canonical
      ? page.canonical.startsWith('/')
        ? seo.global.siteUrl && `${seo.global.siteUrl}${page.canonical}`
        : page.canonical
      : seo.global.siteUrl && `${seo.global.siteUrl}${path === '/' ? '' : path}`
    const listed = seo.global.indexing && !page?.noindex && !isHidden(path)

    setMeta('name', 'description', description)
    setMeta('name', 'robots', listed ? undefined : 'noindex, nofollow')
    setCanonical(address || undefined)
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:site_name', siteName)
    setMeta('property', 'og:title', page?.ogTitle || page?.title || siteName)
    setMeta('property', 'og:description', page?.ogDescription || description)
    setMeta('property', 'og:url', address || undefined)
    setMeta('property', 'og:image', image)
    setMeta('name', 'twitter:card', image ? 'summary_large_image' : 'summary')
  }, [pathname, seo, siteName, imageUrl, isHidden])

  useEffect(() => {
    setIcon(iconUrl)
  }, [iconUrl])

  // Visits by editors looking at drafts are not counted.
  useEffect(() => {
    if (preview) return
    if (ANALYTICS_ID.test(analyticsId)) {
      addScript('cms-analytics', (script) => {
        script.async = true
        script.src = `https://www.googletagmanager.com/gtag/js?id=${analyticsId}`
      })
      addScript('cms-analytics-start', (script) => {
        script.text = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${analyticsId}');`
      })
    }
    if (TAG_MANAGER_ID.test(tagManagerId)) {
      addScript('cms-tag-manager', (script) => {
        script.text = `window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});`
      })
      addScript('cms-tag-manager-load', (script) => {
        script.async = true
        script.src = `https://www.googletagmanager.com/gtm.js?id=${tagManagerId}`
      })
    }
  }, [analyticsId, tagManagerId, preview])

  return null
}
