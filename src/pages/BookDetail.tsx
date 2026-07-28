import { useQuery } from '@tanstack/react-query'
import { Link, useParams } from 'react-router-dom'
import { api, assetUrl } from '../lib/api'
import type { Book } from '../lib/types'
import { ErrorState, Loading } from '../components/states'
import BookReader from '../components/BookReader'
import { useI18n } from '../lib/i18n'

export default function BookDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { t, L } = useI18n()
  const { data, isLoading, isError } = useQuery({
    queryKey: ['public-book', slug],
    queryFn: async () => (await api.get<Book>(`/public/books/${slug}`)).data,
    enabled: !!slug,
  })

  if (isLoading) return <Loading />
  if (isError || !data) return <ErrorState label={t('book.notFound')} />

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <Link to="/books" className="text-sm text-saffron-700 hover:underline">
        {t('book.back')}
      </Link>
      <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-[220px_1fr]">
        <div className="aspect-[3/4] overflow-hidden rounded-lg border border-stone-200 bg-stone-100">
          {data.coverImageUrl ? (
            <img src={assetUrl(data.coverImageUrl)} alt={L(data.title, data.titleHi)} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full items-center justify-center font-serif text-stone-300">
              {t('common.noCover')}
            </div>
          )}
        </div>
        <div>
          {L(data.category, data.categoryHi) && (
            <span className="text-xs font-medium uppercase tracking-wide text-saffron-700">
              {L(data.category, data.categoryHi)}
            </span>
          )}
          <h1 className="mt-1 font-serif text-3xl font-semibold text-stone-800">
            {L(data.title, data.titleHi)}
          </h1>
          {L(data.author, data.authorHi) && (
            <p className="mt-2 text-lg text-stone-600">
              {t('common.by', { author: L(data.author, data.authorHi) })}
            </p>
          )}
          <div className="mt-2 flex flex-wrap gap-x-4 text-sm text-stone-400">
            {data.publishedYear && <span>{data.publishedYear}</span>}
            {L(data.language, data.languageHi) && (
              <span>{L(data.language, data.languageHi)}</span>
            )}
          </div>
          {L(data.description, data.descriptionHi) && (
            <p className="mt-6 whitespace-pre-wrap text-stone-700">
              {L(data.description, data.descriptionHi)}
            </p>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            {data.pageCount > 0 && (
              <a
                href="#read"
                className="inline-block rounded-md bg-saffron-600 px-5 py-2.5 font-medium text-white transition-colors hover:bg-saffron-700"
              >
                {t('book.read')}
              </a>
            )}
            {data.externalUrl && (
              <a
                href={data.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  data.pageCount > 0
                    ? 'inline-block rounded-md border border-stone-300 px-5 py-2.5 font-medium text-stone-700 transition-colors hover:border-saffron-400 hover:text-saffron-700'
                    : 'inline-block rounded-md bg-saffron-600 px-5 py-2.5 font-medium text-white transition-colors hover:bg-saffron-700'
                }
              >
                {t('book.readDownload')}
              </a>
            )}
          </div>
        </div>
      </div>

      {data.pageCount > 0 && (
        <section id="read" className="mt-12 scroll-mt-4">
          <h2 className="mb-4 font-serif text-2xl font-semibold text-stone-800">
            {t('book.readSection')}
          </h2>
          <BookReader slug={data.slug} />
        </section>
      )}
    </div>
  )
}
