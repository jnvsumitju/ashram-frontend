import { useQuery } from '@tanstack/react-query'
import { api, assetUrl } from '../lib/api'
import type { GalleryImage } from '../lib/types'
import PageHeader from '../components/PageHeader'
import { EmptyState, ErrorState, Loading } from '../components/states'
import { useI18n } from '../lib/i18n'

export default function Gallery() {
  const { t } = useI18n()
  const { data, isLoading, isError } = useQuery({
    queryKey: ['public-gallery'],
    queryFn: async () => (await api.get<GalleryImage[]>('/public/gallery')).data,
  })

  return (
    <>
      <PageHeader title={t('gallery.title')} subtitle={t('gallery.subtitle')} />
      <div className="mx-auto max-w-6xl px-4 py-12">
        {isLoading ? (
          <Loading />
        ) : isError ? (
          <ErrorState />
        ) : !data || data.length === 0 ? (
          <EmptyState label={t('gallery.empty')} />
        ) : (
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
            {data.map((img) => (
              <figure
                key={img.id}
                className="break-inside-avoid overflow-hidden rounded-lg border border-stone-200 bg-white"
              >
                <img
                  src={assetUrl(img.imageUrl)}
                  alt={img.title ?? t('gallery.alt')}
                  className="w-full object-cover"
                  loading="lazy"
                />
                {(img.title || img.caption) && (
                  <figcaption className="p-3">
                    {img.title && (
                      <div className="font-serif text-sm font-semibold text-stone-800">
                        {img.title}
                      </div>
                    )}
                    {img.caption && <div className="text-sm text-stone-500">{img.caption}</div>}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
