import type { ImageRef, MediaMap } from '@/content/types'

// Every picture shipped with the website, by its path under src/assets.
const files = import.meta.glob('@/assets/**/*.{png,jpg,jpeg,webp,gif,svg}', {
  eager: true,
  import: 'default',
}) as Record<string, string>

const urlByKey: Record<string, string> = {}
const keyByUrl = new Map<string, string>()

for (const [path, url] of Object.entries(files)) {
  const key = path.slice(path.indexOf('/assets/') + '/assets/'.length)
  urlByKey[key] = url
  keyByUrl.set(url, key)
}

/** Refer to a picture that was imported from src/assets, so content can name it instead of holding a build URL. */
export function asset(url: string, alt = ''): ImageRef {
  const key = keyByUrl.get(url)
  if (!key) throw new Error(`Not a picture from src/assets: ${url}`)
  return { asset: key, alt }
}

/** The address to load a picture from, or undefined when there is none. */
export function imageUrl(ref: ImageRef | null | undefined, media: MediaMap): string | undefined {
  if (!ref) return undefined
  if ('media' in ref) return media[String(ref.media)]?.url
  return urlByKey[ref.asset]
}
