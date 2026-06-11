import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { api, assetUrl } from '../lib/api'
import type { Teaching } from '../lib/types'
import { formatDate } from '../lib/format'
import PageHeader from '../components/PageHeader'
import { EmptyState, ErrorState, Loading } from '../components/states'
import { useI18n } from '../lib/i18n'

export default function Teachings() {
  const { t } = useI18n()
  const { data, isLoading, isError } = useQuery({
    queryKey: ['public-teachings'],
    queryFn: async () => (await api.get<Teaching[]>('/public/teachings')).data,
  })

  return (
    <>
      <PageHeader title={t('teachings.title')} subtitle={t('teachings.subtitle')} />
      <div className="mx-auto max-w-4xl px-4 py-12">
        {isLoading ? (
          <Loading />
        ) : isError ? (
          <ErrorState />
        ) : !data || data.length === 0 ? (
          <EmptyState label={t('teachings.empty')} />
        ) : (
          <div className="space-y-8">
            {data.map((t) => (
              <Link
                key={t.id}
                to={`/teachings/${t.slug}`}
                className="group flex gap-5 rounded-lg border border-stone-200 bg-white p-5 transition-shadow hover:shadow-md"
              >
                {t.coverImageUrl && (
                  <img
                    src={assetUrl(t.coverImageUrl)}
                    alt={t.title}
                    className="hidden h-28 w-28 flex-none rounded-md object-cover sm:block"
                  />
                )}
                <div className="min-w-0">
                  <div className="text-xs text-stone-400">
                    {t.author && <span>{t.author}</span>}
                    {t.author && t.publishedAt && <span> · </span>}
                    {t.publishedAt && <span>{formatDate(t.publishedAt)}</span>}
                  </div>
                  <h2 className="mt-1 font-serif text-xl font-semibold text-stone-800 group-hover:text-saffron-700">
                    {t.title}
                  </h2>
                  {t.excerpt && <p className="mt-2 line-clamp-3 text-stone-600">{t.excerpt}</p>}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
