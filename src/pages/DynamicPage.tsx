import { useQuery } from '@tanstack/react-query'
import { useParams } from 'react-router-dom'
import { api } from '../lib/api'
import type { Page } from '../lib/types'
import RichText from '../components/RichText'
import PageHeader from '../components/PageHeader'
import { ErrorState, Loading } from '../components/states'
import { useI18n } from '../lib/i18n'

export default function DynamicPage() {
  const { t } = useI18n()
  const { slug } = useParams<{ slug: string }>()
  const { data, isLoading, isError } = useQuery({
    queryKey: ['public-page', slug],
    queryFn: async () => (await api.get<Page>(`/public/pages/${slug}`)).data,
    enabled: !!slug,
  })

  if (isLoading) return <Loading />
  if (isError || !data) return <ErrorState label={t('page.notFound')} />

  return (
    <>
      <PageHeader title={data.title} />
      <div className="mx-auto max-w-3xl px-4 py-12">
        {data.body ? <RichText html={data.body} /> : null}
      </div>
    </>
  )
}
