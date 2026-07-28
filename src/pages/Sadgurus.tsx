import { useQuery } from '@tanstack/react-query'
import { api, assetUrl } from '../lib/api'
import type { Sadguru } from '../lib/types'
import PageHeader from '../components/PageHeader'
import { EmptyState, ErrorState, Loading } from '../components/states'
import { useI18n } from '../lib/i18n'

export default function Sadgurus() {
  const { t, L } = useI18n()
  const { data, isLoading, isError } = useQuery({
    queryKey: ['public-sadgurus'],
    queryFn: async () => (await api.get<Sadguru[]>('/public/sadgurus')).data,
  })

  return (
    <>
      <PageHeader title={t('sadgurus.title')} subtitle={t('sadgurus.subtitle')} />
      <div className="mx-auto max-w-4xl px-4 py-12">
        {isLoading ? (
          <Loading />
        ) : isError ? (
          <ErrorState />
        ) : !data || data.length === 0 ? (
          <EmptyState label={t('sadgurus.empty')} />
        ) : (
          <div className="space-y-8">
            {data.map((s) => (
              <article
                key={s.id}
                className="flex flex-col gap-5 rounded-lg border border-stone-200 bg-white p-5 sm:flex-row"
              >
                <img
                  src={assetUrl(s.photoUrl)}
                  alt={L(s.name, s.nameHi)}
                  className="h-48 w-40 flex-none self-center rounded-xl object-cover ring-1 ring-stone-200 sm:self-start"
                  loading="lazy"
                />
                <div className="min-w-0">
                  <h2 className="font-serif text-2xl font-semibold text-stone-800">
                    {L(s.name, s.nameHi)}
                  </h2>
                  {L(s.description, s.descriptionHi) && (
                    <p className="mt-2 whitespace-pre-line leading-relaxed text-stone-600">
                      {L(s.description, s.descriptionHi)}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
