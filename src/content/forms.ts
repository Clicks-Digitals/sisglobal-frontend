/*
 * Sends what a visitor filled in to the API, where it is kept for the team to
 * read in the CMS. Without an API there is nowhere to send it, and the forms
 * behave as they always have.
 */

const API_URL = (import.meta.env.PROD ? 'https://sisglobal.clicksdev.com/api' : import.meta.env.VITE_API_URL)?.replace(/\/+$/, '')

export const FORM_FAILED = 'We could not send this just now. Please try again in a moment.'

export async function sendForm(form: 'contact' | 'application', body: Record<string, string> | FormData): Promise<void> {
  if (!API_URL) return
  let response: Response
  try {
    response = await fetch(
      `${API_URL}/forms/${form}/`,
      body instanceof FormData
        ? { method: 'POST', body }
        : { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) },
    )
  } catch {
    throw new Error(FORM_FAILED)
  }
  if (response.ok) return
  let detail: unknown
  try {
    detail = ((await response.json()) as { detail?: unknown }).detail
  } catch {
    detail = undefined
  }
  // A 400 says what to correct (a file that is too large, for example). Anything else is ours to fix.
  throw new Error(response.status === 400 && typeof detail === 'string' ? detail : FORM_FAILED)
}
