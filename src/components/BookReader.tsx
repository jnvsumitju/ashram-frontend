import { useEffect, useRef, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { api, assetUrl } from '../lib/api'
import type { BookPage } from '../lib/types'
import { ErrorState, Loading } from './states'
import { useI18n } from '../lib/i18n'

/**
 * A continuous, webpage-like reader. Every rendered page image is laid out in a
 * single tall column and lazy-loaded as it approaches the viewport, so even a
 * long book reads like one long scrolling page — there is no visible "load
 * more" and no page flipping. A slim sticky bar shows reading progress.
 *
 * Each page reserves its space up-front via an aspect-ratio box (from the
 * stored page dimensions), so the scroll height is correct before any image
 * downloads. That keeps native lazy-loading honest and avoids layout shift.
 */
export default function BookReader({ slug }: { slug: string }) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['public-book-pages', slug],
    queryFn: async () => (await api.get<BookPage[]>(`/public/books/${slug}/pages`)).data,
    enabled: !!slug,
  })

  const { t } = useI18n()
  const [current, setCurrent] = useState(1)
  const containerRef = useRef<HTMLDivElement>(null)
  const visibleRef = useRef<Set<number>>(new Set())
  const total = data?.length ?? 0

  // Track which page sits in the middle of the viewport to drive the progress
  // bar, without any scroll listeners.
  useEffect(() => {
    const root = containerRef.current
    if (!root || total === 0) return
    visibleRef.current = new Set()
    const slots = root.querySelectorAll<HTMLElement>('[data-page]')
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const n = Number((e.target as HTMLElement).dataset.page)
          if (e.isIntersecting) visibleRef.current.add(n)
          else visibleRef.current.delete(n)
        }
        const visible = Array.from(visibleRef.current)
        if (visible.length > 0) setCurrent(Math.min(...visible))
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    )
    slots.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [slug, total])

  if (isLoading) return <Loading />
  if (isError || !data || data.length === 0) {
    return <ErrorState label={t('book.pagesError')} />
  }

  return (
    <div ref={containerRef}>
      <div className="sticky top-0 z-10 mb-6">
        <div className="mx-auto flex max-w-3xl items-center gap-3 rounded-md border border-stone-200 bg-white/90 px-3 py-2 text-sm text-stone-500 backdrop-blur">
          <span className="tabular-nums">{t('book.pageProgress', { current, total })}</span>
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-stone-100">
            <div
              className="h-full rounded-full bg-saffron-500 transition-[width] duration-200"
              style={{ width: `${(current / total) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-3xl flex-col gap-6">
        {data.map((p) => (
          <div
            key={p.pageNumber}
            data-page={p.pageNumber}
            style={{ aspectRatio: p.width && p.height ? `${p.width} / ${p.height}` : '1 / 1.414' }}
            className="relative overflow-hidden rounded-md border border-stone-200 bg-white shadow-sm"
          >
            <img
              src={assetUrl(p.imageUrl)}
              alt={t('common.pageAlt', { n: p.pageNumber })}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  )
}
