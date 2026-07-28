import { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { api, assetUrl } from '../lib/api'
import type { Sadguru } from '../lib/types'
import { useI18n } from '../lib/i18n'

// How long each slide stays before the carousel advances on its own.
const AUTO_ADVANCE_MS = 6000

/**
 * Home-page carousel of the ashram's sadgurus (photo + name + short description).
 * Content is authored in the admin portal; this only renders published entries.
 * Returns nothing when there are none, so the home page degrades gracefully.
 */
export default function SadguruCarousel() {
  const { t, L } = useI18n()
  const { data } = useQuery({
    queryKey: ['public-sadgurus'],
    queryFn: async () => (await api.get<Sadguru[]>('/public/sadgurus')).data,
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
    <section aria-roledescription="carousel" aria-label={t('sadguru.carousel')}>
      <h2 className="mb-6 text-center font-serif text-2xl font-semibold text-stone-800">
        {t('home.section.sadgurus')}
      </h2>
      <div
        className="relative overflow-hidden rounded-2xl border border-stone-200 bg-gradient-to-b from-saffron-50 to-white"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {items.map((s) => (
            <figure
              key={s.id}
              className="flex w-full flex-none flex-col items-center gap-6 p-8 text-center sm:flex-row sm:gap-10 sm:p-12 sm:text-left"
            >
              <img
                src={assetUrl(s.photoUrl)}
                alt={L(s.name, s.nameHi)}
                className="h-48 w-40 flex-none rounded-xl object-cover shadow-sm ring-1 ring-stone-200 sm:h-64 sm:w-52"
                loading="lazy"
              />
              <figcaption className="min-w-0">
                <h3 className="font-serif text-2xl font-semibold text-stone-800 sm:text-3xl">
                  {L(s.name, s.nameHi)}
                </h3>
                {L(s.description, s.descriptionHi) && (
                  <p className="mt-3 max-w-prose whitespace-pre-line leading-relaxed text-stone-600">
                    {L(s.description, s.descriptionHi)}
                  </p>
                )}
              </figcaption>
            </figure>
          ))}
        </div>

        {count > 1 && (
          <>
            <button
              type="button"
              aria-label={t('sadguru.prev')}
              onClick={() => go(index - 1)}
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2 text-stone-700 shadow-sm ring-1 ring-stone-200 backdrop-blur transition-colors hover:bg-white hover:text-saffron-700"
            >
              <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  d="M12.79 5.23a.75.75 0 0 1 0 1.06L9.06 10l3.73 3.71a.75.75 0 1 1-1.06 1.06l-4.25-4.24a.75.75 0 0 1 0-1.06l4.25-4.24a.75.75 0 0 1 1.06 0Z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
            <button
              type="button"
              aria-label={t('sadguru.next')}
              onClick={() => go(index + 1)}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2 text-stone-700 shadow-sm ring-1 ring-stone-200 backdrop-blur transition-colors hover:bg-white hover:text-saffron-700"
            >
              <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  d="M7.21 14.77a.75.75 0 0 1 0-1.06L10.94 10 7.21 6.29a.75.75 0 1 1 1.06-1.06l4.25 4.24a.75.75 0 0 1 0 1.06l-4.25 4.24a.75.75 0 0 1-1.06 0Z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
            <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
              {items.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={t('sadguru.goTo', { n: i + 1 })}
                  aria-current={i === index ? true : undefined}
                  onClick={() => go(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === index ? 'w-6 bg-saffron-600' : 'w-2 bg-stone-300 hover:bg-stone-400'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
