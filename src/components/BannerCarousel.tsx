import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { api, assetUrl } from '../lib/api'
import type { Banner } from '../lib/types'
import { useI18n } from '../lib/i18n'

// How long each slide stays before the carousel advances on its own.
const AUTO_ADVANCE_MS = 7000

/** Absolute URLs leave the site; anything else is an in-app route. */
function isExternal(url: string): boolean {
  return /^https?:\/\//i.test(url)
}

function SlideLink({
  url,
  label,
  focusable,
}: {
  url: string
  label: string
  /** Off-screen slides are aria-hidden, so their button must leave the tab order too. */
  focusable: boolean
}) {
  const className =
    'inline-block rounded-md bg-saffron-600 px-6 py-2.5 font-medium text-white shadow-sm transition-colors hover:bg-saffron-700'
  const tabIndex = focusable ? undefined : -1
  return isExternal(url) ? (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      tabIndex={tabIndex}
    >
      {label}
    </a>
  ) : (
    <Link to={url} className={className} tabIndex={tabIndex}>
      {label}
    </Link>
  )
}

/**
 * Full-width hero carousel at the top of the home page. Slides are authored in
 * the admin portal (image + optional bilingual heading/subtext and a call to
 * action); only published ones are returned. Renders nothing when there are
 * none, so the home page falls back to its normal hero.
 */
export default function BannerCarousel() {
  const { t, L } = useI18n()
  const { data } = useQuery({
    queryKey: ['public-banners'],
    queryFn: async () => (await api.get<Banner[]>('/public/banners')).data,
  })

  const items = data ?? []
  const count = items.length
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  // Keep the active index in range if the list size changes (e.g. data loads in).
  useEffect(() => {
    if (index > count - 1) setIndex(0)
  }, [count, index])

  // Auto-advance, paused on hover/focus, and only when there's more than one slide.
  useEffect(() => {
    if (count <= 1 || paused) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), AUTO_ADVANCE_MS)
    return () => window.clearInterval(id)
  }, [count, paused])

  if (count === 0) return null

  const go = (next: number) => setIndex(((next % count) + count) % count)

  return (
    <section
      aria-roledescription="carousel"
      aria-label={t('banner.carousel')}
      className="relative isolate overflow-hidden bg-stone-900"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(index - 1)
        if (e.key === 'ArrowRight') go(index + 1)
      }}
    >
      {/* Slides are stacked and cross-faded; the active one drives the height. */}
      <div className="relative h-[19rem] sm:h-[24rem] lg:h-[30rem]">
        {items.map((b, i) => {
          const heading = L(b.heading, b.headingHi)
          const subtext = L(b.subtext, b.subtextHi)
          const linkLabel = L(b.linkLabel, b.linkLabelHi)
          const active = i === index
          return (
            <div
              key={b.id}
              className={`absolute inset-0 transition-opacity duration-700 ${
                active ? 'opacity-100' : 'pointer-events-none opacity-0'
              }`}
              aria-hidden={!active}
            >
              <img
                src={assetUrl(b.imageUrl)}
                alt={heading || ''}
                className="h-full w-full object-cover"
                loading={i === 0 ? 'eager' : 'lazy'}
              />
              {(heading || subtext || (b.linkUrl && linkLabel)) && (
                <>
                  {/* Scrim keeps text legible over any photo. */}
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/75 via-stone-900/35 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
                    <div className="mx-auto max-w-6xl text-center sm:text-left">
                      {heading && (
                        <h2 className="font-serif text-2xl font-semibold text-white drop-shadow sm:text-4xl">
                          {heading}
                        </h2>
                      )}
                      {subtext && (
                        <p className="mx-auto mt-2 max-w-2xl text-sm text-stone-100 drop-shadow sm:mx-0 sm:text-base">
                          {subtext}
                        </p>
                      )}
                      {b.linkUrl && linkLabel && (
                        <div className="mt-5">
                          <SlideLink url={b.linkUrl} label={linkLabel} focusable={active} />
                        </div>
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>
          )
        })}
      </div>

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label={t('banner.prev')}
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2 text-stone-700 shadow transition-colors hover:bg-white"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label={t('banner.next')}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2 text-stone-700 shadow transition-colors hover:bg-white"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2">
            {items.map((b, i) => (
              <button
                key={b.id}
                type="button"
                onClick={() => go(i)}
                aria-label={t('banner.goTo', { n: i + 1 })}
                aria-current={i === index ? true : undefined}
                className={`h-2 rounded-full transition-all ${
                  i === index ? 'w-6 bg-white' : 'w-2 bg-white/60 hover:bg-white/90'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  )
}
