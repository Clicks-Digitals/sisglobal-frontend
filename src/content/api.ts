/*
 * Where the website finds the CMS API. Nothing needs to be set: builds always
 * use the live address. During local development VITE_API_URL may point
 * somewhere else, such as a Django dev server on localhost; left unset, the
 * live API is used there too.
 */

const LIVE_API_URL = 'https://sisglobal.clicksdev.com/api'

/** The CMS API, without a trailing slash. */
export const API_URL = (import.meta.env.PROD ? LIVE_API_URL : import.meta.env.VITE_API_URL || LIVE_API_URL).replace(/\/+$/, '')
