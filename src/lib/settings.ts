import { useQuery } from '@tanstack/react-query'
import { api } from './api'
import type { Lang } from './i18n'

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

/**
 * Read a translatable setting. Hindi values live under a ".hi"-suffixed key
 * (e.g. "site.title.hi"); when the site is in Hindi and that key has a value we
 * use it, otherwise we fall back to the base (English) key — so an untranslated
 * setting never renders blank.
 */
export function localizedSetting(
  settings: SiteSettings | undefined,
  key: string,
  lang: Lang,
): string | undefined {
  if (lang === 'hi') {
    const hi = settingValue(settings, `${key}.hi`)
    if (hi) return hi
  }
  return settingValue(settings, key)
}
