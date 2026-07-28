import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { api, assetUrl } from '../lib/api'
import type { Book } from '../lib/types'
import PageHeader from '../components/PageHeader'
import { EmptyState, ErrorState, Loading } from '../components/states'
import { useI18n } from '../lib/i18n'

export default function Books() {
  const { t, L } = useI18n()
  const { data, isLoading, isError } = useQuery({
    queryKey: ['public-books'],
    queryFn: async () => (await api.get<Book[]>('/public/books')).data,
  })

  return (
    <>
      <PageHeader title={t('books.title')} subtitle={t('books.subtitle')} />
      <div className="mx-auto max-w-6xl px-4 py-12">
        {isLoading ? (
          <Loading />
        ) : isError ? (
          <ErrorState />
        ) : !data || data.length === 0 ? (
          <EmptyState label={t('books.empty')} />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.map((book) => (
              <Link
                key={book.id}
                to={`/books/${book.slug}`}
                className="group flex flex-col overflow-hidden rounded-lg border border-stone-200 bg-white transition-shadow hover:shadow-md"
              >
                <div className="aspect-[3/4] overflow-hidden bg-stone-100">
                  {book.coverImageUrl ? (
                    <img
                      src={assetUrl(book.coverImageUrl)}
                      alt={L(book.title, book.titleHi)}
                      className="h-full w-full object-cover transition-transform group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center font-serif text-stone-300">
                      {t('common.noCover')}
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-4">
                  {L(book.category, book.categoryHi) && (
                    <span className="mb-1 text-xs font-medium uppercase tracking-wide text-saffron-700">
                      {L(book.category, book.categoryHi)}
                    </span>
                  )}
                  <h2 className="font-serif text-lg font-semibold text-stone-800 group-hover:text-saffron-700">
                    {L(book.title, book.titleHi)}
                  </h2>
                  {L(book.author, book.authorHi) && (
                    <p className="mt-1 text-sm text-stone-500">
                      {t('common.by', { author: L(book.author, book.authorHi) })}
                    </p>
                  )}
                  {book.pageCount > 0 && (
                    <span className="mt-3 inline-flex w-fit items-center rounded-full bg-saffron-50 px-2.5 py-1 text-xs font-medium text-saffron-700">
                      {t('books.readOnline')} · {book.pageCount}{' '}
                      {t(book.pageCount === 1 ? 'common.page' : 'common.pages')}
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
