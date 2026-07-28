import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { api } from '../lib/api'
import type { Page } from '../lib/types'
import RichText from '../components/RichText'
import PageHeader from '../components/PageHeader'
import { Loading } from '../components/states'
import { useI18n } from '../lib/i18n'

export default function About() {
  const { t, L } = useI18n()
  // Admins can author this page in the CMS under the slug "about"; until then we
  // show sensible default copy so the route is never empty.
  const { data, isLoading } = useQuery({
    queryKey: ['public-page', 'about'],
    queryFn: async () => (await api.get<Page>('/public/pages/about')).data,
    retry: false,
  })

  if (isLoading) return <Loading />

  if (data) {
    return (
      <>
        <PageHeader title={L(data.title, data.titleHi)} />
        <div className="mx-auto max-w-3xl px-4 py-12">
          {L(data.body, data.bodyHi) ? <RichText html={L(data.body, data.bodyHi)} /> : null}
        </div>
      </>
    )
  }

  return (
    <>
      <PageHeader title={t('about.title')} subtitle={t('about.subtitle')} />
      <div className="mx-auto max-w-3xl space-y-4 px-4 py-12 leading-relaxed text-stone-700">
        <p>{t('about.body1')}</p>
        <p>
          {t('about.body2.pre')}
          <Link to="/books" className="text-saffron-700 underline">
            {t('about.link.library')}
          </Link>
          {t('about.body2.mid2')}
          <Link to="/events" className="text-saffron-700 underline">
            {t('about.link.event')}
          </Link>
          {t('about.body2.mid3')}
          <Link to="/contact" className="text-saffron-700 underline">
            {t('about.link.reach')}
          </Link>
          {t('about.body2.end')}
        </p>
      </div>
    </>
  )
}
