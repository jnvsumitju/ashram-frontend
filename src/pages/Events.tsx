import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { api, assetUrl } from '../lib/api'
import type { AshramEvent } from '../lib/types'
import { formatDateTime } from '../lib/format'
import PageHeader from '../components/PageHeader'
import { EmptyState, ErrorState, Loading } from '../components/states'
import { useI18n } from '../lib/i18n'

function EventCard({ event }: { event: AshramEvent }) {
  const { L } = useI18n()
  return (
    <Link
      to={`/events/${event.slug}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-stone-200 bg-white transition-shadow hover:shadow-md"
    >
      {event.coverImageUrl && (
        <div className="aspect-[2/1] overflow-hidden bg-stone-100">
          <img
            src={assetUrl(event.coverImageUrl)}
            alt={L(event.title, event.titleHi)}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <span className="text-xs font-medium uppercase tracking-wide text-saffron-700">
          {formatDateTime(event.startAt)}
        </span>
        <h2 className="mt-1 font-serif text-lg font-semibold text-stone-800 group-hover:text-saffron-700">
          {L(event.title, event.titleHi)}
        </h2>
        {L(event.location, event.locationHi) && (
          <p className="mt-1 text-sm text-stone-500">{L(event.location, event.locationHi)}</p>
        )}
      </div>
    </Link>
  )
}

export default function Events() {
  const { t } = useI18n()
  const { data, isLoading, isError } = useQuery({
    queryKey: ['public-events'],
    queryFn: async () => (await api.get<AshramEvent[]>('/public/events')).data,
  })

  const now = Date.now()
  const upcoming = (data ?? []).filter((e) => new Date(e.startAt).getTime() >= now)
  const past = (data ?? []).filter((e) => new Date(e.startAt).getTime() < now)

  return (
    <>
      <PageHeader title={t('events.title')} subtitle={t('events.subtitle')} />
      <div className="mx-auto max-w-6xl px-4 py-12">
        {isLoading ? (
          <Loading />
        ) : isError ? (
          <ErrorState />
        ) : !data || data.length === 0 ? (
          <EmptyState label={t('events.empty')} />
        ) : (
          <div className="space-y-12">
            {upcoming.length > 0 && (
              <section>
                <h2 className="mb-4 font-serif text-2xl font-semibold text-stone-800">
                  {t('events.upcoming')}
                </h2>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {upcoming.map((e) => (
                    <EventCard key={e.id} event={e} />
                  ))}
                </div>
              </section>
            )}
            {past.length > 0 && (
              <section>
                <h2 className="mb-4 font-serif text-2xl font-semibold text-stone-500">
                  {t('events.past')}
                </h2>
                <div className="grid grid-cols-1 gap-6 opacity-75 sm:grid-cols-2 lg:grid-cols-3">
                  {past.map((e) => (
                    <EventCard key={e.id} event={e} />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </>
  )
}
