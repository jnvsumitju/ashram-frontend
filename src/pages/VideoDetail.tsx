import { useQuery } from '@tanstack/react-query'
import { Link, useParams } from 'react-router-dom'
import { api } from '../lib/api'
import type { Video } from '../lib/types'
import { youtubeEmbed } from '../lib/format'
import { ErrorState, Loading } from '../components/states'
import { useI18n } from '../lib/i18n'

export default function VideoDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { t, L } = useI18n()
  const { data, isLoading, isError } = useQuery({
    queryKey: ['public-video', slug],
    queryFn: async () => (await api.get<Video>(`/public/videos/${slug}`)).data,
    enabled: !!slug,
  })

  if (isLoading) return <Loading />
  if (isError || !data) return <ErrorState label={t('video.notFound')} />

  const embed = data.provider === 'youtube' ? youtubeEmbed(data.videoUrl) : null

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <Link to="/videos" className="text-sm text-saffron-700 hover:underline">
        {t('video.back')}
      </Link>
      <div className="mt-6 overflow-hidden rounded-lg border border-stone-200 bg-black">
        {embed ? (
          <div className="aspect-video">
            <iframe
              src={embed}
              title={L(data.title, data.titleHi)}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="flex aspect-video items-center justify-center bg-stone-100">
            <a
              href={data.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-saffron-600 px-5 py-2.5 font-medium text-white hover:bg-saffron-700"
            >
              {t('video.watchExternal')}
            </a>
          </div>
        )}
      </div>
      {L(data.category, data.categoryHi) && (
        <span className="mt-6 inline-block text-xs font-medium uppercase tracking-wide text-saffron-700">
          {L(data.category, data.categoryHi)}
        </span>
      )}
      <h1 className="mt-1 font-serif text-2xl font-semibold text-stone-800">
        {L(data.title, data.titleHi)}
      </h1>
      {L(data.description, data.descriptionHi) && (
        <p className="mt-4 whitespace-pre-wrap text-stone-700">
          {L(data.description, data.descriptionHi)}
        </p>
      )}
    </div>
  )
}
