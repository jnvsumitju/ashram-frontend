import { useQuery } from '@tanstack/react-query'
import { Link, useParams } from 'react-router-dom'
import { api, assetUrl } from '../lib/api'
import type { Teaching } from '../lib/types'
import { formatDate } from '../lib/format'
import RichText from '../components/RichText'
import { ErrorState, Loading } from '../components/states'
import { useI18n } from '../lib/i18n'

export default function TeachingDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { t } = useI18n()
  const { data, isLoading, isError } = useQuery({
    queryKey: ['public-teaching', slug],
    queryFn: async () => (await api.get<Teaching>(`/public/teachings/${slug}`)).data,
    enabled: !!slug,
  })

  if (isLoading) return <Loading />
  if (isError || !data) return <ErrorState label={t('teaching.notFound')} />

  const tags = (data.tags ?? '')
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean)

  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <Link to="/teachings" className="text-sm text-saffron-700 hover:underline">
        {t('teaching.back')}
      </Link>
      <h1 className="mt-6 font-serif text-4xl font-semibold leading-tight text-stone-800">
        {data.title}
      </h1>
      <div className="mt-3 text-sm text-stone-400">
        {data.author && <span>{data.author}</span>}
        {data.author && data.publishedAt && <span> · </span>}
        {data.publishedAt && <span>{formatDate(data.publishedAt)}</span>}
      </div>
      {data.coverImageUrl && (
        <img
          src={assetUrl(data.coverImageUrl)}
          alt={data.title}
          className="mt-6 w-full rounded-lg border border-stone-200 object-cover"
        />
      )}
      {data.excerpt && (
        <p className="mt-6 border-l-4 border-saffron-200 pl-4 text-lg italic text-stone-600">
          {data.excerpt}
        </p>
      )}
      {data.body && (
        <div className="mt-8">
          <RichText html={data.body} />
        </div>
      )}
      {tags.length > 0 && (
        <div className="mt-10 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key={tag} className="rounded-full bg-saffron-50 px-3 py-1 text-xs text-saffron-700">
              {tag}
            </span>
          ))}
        </div>
      )}
    </article>
  )
}
