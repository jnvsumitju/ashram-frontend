import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { api, assetUrl } from '../lib/api'
import type { AshramEvent, Book, Teaching } from '../lib/types'
import { formatDate, formatDateTime } from '../lib/format'
import { useSettings, settingValue } from '../lib/settings'
import { useI18n } from '../lib/i18n'

function SectionHeader({ title, to, linkLabel }: { title: string; to: string; linkLabel: string }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <h2 className="font-serif text-2xl font-semibold text-stone-800">{title}</h2>
      <Link to={to} className="flex-none text-sm font-medium text-saffron-700 hover:underline">
        {linkLabel} →
      </Link>
    </div>
  )
}

export default function Home() {
  const { data: settings } = useSettings()
  const { t } = useI18n()
  const title = settingValue(settings, 'site.title') ?? 'the Ashram'
  const tagline = settingValue(settings, 'site.tagline') ?? t('home.tagline.default')

  const books = useQuery({
    queryKey: ['public-books'],
    queryFn: async () => (await api.get<Book[]>('/public/books')).data,
  })
  const events = useQuery({
    queryKey: ['public-events'],
    queryFn: async () => (await api.get<AshramEvent[]>('/public/events')).data,
  })
  const teachings = useQuery({
    queryKey: ['public-teachings'],
    queryFn: async () => (await api.get<Teaching[]>('/public/teachings')).data,
  })

  const now = Date.now()
  const upcoming = (events.data ?? [])
    .filter((e) => new Date(e.startAt).getTime() >= now)
    .slice(0, 3)
  const latestTeachings = (teachings.data ?? []).slice(0, 3)
  const featuredBooks = (books.data ?? []).slice(0, 4)

  return (
    <>
      <section className="bg-gradient-to-b from-saffron-50 to-stone-50">
        <div className="mx-auto max-w-6xl px-4 py-24 text-center">
          <h1 className="font-serif text-4xl font-semibold text-stone-800 sm:text-5xl">
            {t('home.welcome', { title })}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-stone-600">{tagline}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/teachings"
              className="rounded-md bg-saffron-600 px-6 py-2.5 font-medium text-white transition-colors hover:bg-saffron-700"
            >
              {t('home.cta.teachings')}
            </Link>
            <Link
              to="/events"
              className="rounded-md border border-stone-300 bg-white px-6 py-2.5 font-medium text-stone-700 transition-colors hover:border-saffron-400 hover:text-saffron-700"
            >
              {t('home.cta.events')}
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-16 px-4 py-16">
        {upcoming.length > 0 && (
          <section>
            <SectionHeader
              title={t('home.section.events')}
              to="/events"
              linkLabel={t('home.section.events.link')}
            />
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {upcoming.map((e) => (
                <Link
                  key={e.id}
                  to={`/events/${e.slug}`}
                  className="group rounded-lg border border-stone-200 bg-white p-5 transition-shadow hover:shadow-md"
                >
                  <span className="text-xs font-medium uppercase tracking-wide text-saffron-700">
                    {formatDateTime(e.startAt)}
                  </span>
                  <h3 className="mt-1 font-serif text-lg font-semibold text-stone-800 group-hover:text-saffron-700">
                    {e.title}
                  </h3>
                  {e.location && <p className="mt-1 text-sm text-stone-500">{e.location}</p>}
                </Link>
              ))}
            </div>
          </section>
        )}

        {latestTeachings.length > 0 && (
          <section>
            <SectionHeader
              title={t('home.section.teachings')}
              to="/teachings"
              linkLabel={t('home.section.teachings.link')}
            />
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {latestTeachings.map((t) => (
                <Link
                  key={t.id}
                  to={`/teachings/${t.slug}`}
                  className="group rounded-lg border border-stone-200 bg-white p-5 transition-shadow hover:shadow-md"
                >
                  <div className="text-xs text-stone-400">
                    {t.author && <span>{t.author}</span>}
                    {t.author && t.publishedAt && <span> · </span>}
                    {t.publishedAt && <span>{formatDate(t.publishedAt)}</span>}
                  </div>
                  <h3 className="mt-1 font-serif text-lg font-semibold text-stone-800 group-hover:text-saffron-700">
                    {t.title}
                  </h3>
                  {t.excerpt && (
                    <p className="mt-2 line-clamp-3 text-sm text-stone-600">{t.excerpt}</p>
                  )}
                </Link>
              ))}
            </div>
          </section>
        )}

        {featuredBooks.length > 0 && (
          <section>
            <SectionHeader
              title={t('home.section.books')}
              to="/books"
              linkLabel={t('home.section.books.link')}
            />
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
              {featuredBooks.map((b) => (
                <Link
                  key={b.id}
                  to={`/books/${b.slug}`}
                  className="group flex flex-col overflow-hidden rounded-lg border border-stone-200 bg-white transition-shadow hover:shadow-md"
                >
                  <div className="aspect-[3/4] overflow-hidden bg-stone-100">
                    {b.coverImageUrl ? (
                      <img
                        src={assetUrl(b.coverImageUrl)}
                        alt={b.title}
                        className="h-full w-full object-cover transition-transform group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center font-serif text-stone-300">
                        {t('common.noCover')}
                      </div>
                    )}
                  </div>
                  <div className="p-3">
                    <h3 className="font-serif text-sm font-semibold text-stone-800 group-hover:text-saffron-700">
                      {b.title}
                    </h3>
                    {b.author && (
                      <p className="mt-0.5 text-xs text-stone-500">
                        {t('common.by', { author: b.author })}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  )
}
