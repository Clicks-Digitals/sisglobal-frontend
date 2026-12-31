import { useSyncExternalStore } from 'react'

/*
 * Whether the page on screen is the “not found” page, so SiteHead can title it
 * and keep it out of search results. The page marks itself while it is shown.
 */

let notFound = false
const listeners = new Set<() => void>()

function set(value: boolean) {
  if (notFound === value) return
  notFound = value
  listeners.forEach((listener) => listener())
}

/** Call while the not-found page is shown; the returned function undoes it. */
export function markNotFound(): () => void {
  set(true)
  return () => set(false)
}

export function useNotFound(): boolean {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => notFound,
  )
}
