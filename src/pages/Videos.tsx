import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { api, assetUrl } from '../lib/api'
import type { Video } from '../lib/types'
import PageHeader from '../components/PageHeader'
import { EmptyState, ErrorState, Loading } from '../components/states'
import { useI18n } from '../lib/i18n'

export default function Videos() {
  const { t, L } = useI18n()
  const { data, isLoading, isError } = useQuery({
    queryKey: ['public-videos'],
    queryFn: async () => (await api.get<Video[]>('/public/videos')).data,
  })

  return (
    <>
      <PageHeader title={t('videos.title')} subtitle={t('videos.subtitle')} />
      <div className="mx-auto max-w-6xl px-4 py-12">
        {isLoading ? (
          <Loading />
        ) : isError ? (
          <ErrorState />
        ) : !data || data.length === 0 ? (
          <EmptyState label={t('videos.empty')} />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.map((video) => (
              <Link
                key={video.id}
                to={`/videos/${video.slug}`}
                className="group flex flex-col overflow-hidden rounded-lg border border-stone-200 bg-white transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-video overflow-hidden bg-stone-100">
                  {video.thumbnailUrl ? (
                    <img
                      src={assetUrl(video.thumbnailUrl)}
                      alt={L(video.title, video.titleHi)}
                      className="h-full w-full object-cover transition-transform group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center font-serif text-stone-300">
                      {t('videos.watch')}
                    </div>
                  )}
                  <span className="absolute inset-0 flex items-center justify-center text-4xl text-white/90 drop-shadow">
                    ▶
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  {L(video.category, video.categoryHi) && (
                    <span className="mb-1 text-xs font-medium uppercase tracking-wide text-saffron-700">
                      {L(video.category, video.categoryHi)}
                    </span>
                  )}
                  <h2 className="font-serif text-lg font-semibold text-stone-800 group-hover:text-saffron-700">
                    {L(video.title, video.titleHi)}
                  </h2>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
