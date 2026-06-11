import axios from 'axios'

const baseURL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080/api'

export const apiBaseUrl = baseURL

/** Resolve a stored asset path (e.g. /api/public/media/x) or external URL to a loadable URL. */
export function assetUrl(path?: string | null): string {
  if (!path) return ''
  if (/^https?:\/\//.test(path)) return path
  const origin = baseURL.replace(/\/api\/?$/, '')
  return origin + path
}

export const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
})
