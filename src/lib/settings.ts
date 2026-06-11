import { useQuery } from '@tanstack/react-query'
import { api } from './api'

// Flat key/value map from GET /public/settings (e.g. "site.title", "contact.email").
export type SiteSettings = Record<string, string>

export function useSettings() {
  return useQuery({
    queryKey: ['public-settings'],
    queryFn: async () => (await api.get<SiteSettings>('/public/settings')).data,
    staleTime: 5 * 60 * 1000,
  })
}

/** Read a setting, trimming blanks; returns undefined when missing or empty. */
export function settingValue(settings: SiteSettings | undefined, key: string): string | undefined {
  const v = settings?.[key]?.trim()
  return v ? v : undefined
}
