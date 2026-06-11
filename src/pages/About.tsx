import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { api } from '../lib/api'
import type { Page } from '../lib/types'
import RichText from '../components/RichText'
import PageHeader from '../components/PageHeader'
import { Loading } from '../components/states'

export default function About() {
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
        <PageHeader title={data.title} />
        <div className="mx-auto max-w-3xl px-4 py-12">
          {data.body ? <RichText html={data.body} /> : null}
        </div>
      </>
    )
  }

  return (
    <>
      <PageHeader title="About" subtitle="Our lineage, mission, and the path we follow." />
      <div className="mx-auto max-w-3xl space-y-4 px-4 py-12 leading-relaxed text-stone-700">
        <p>
          Our ashram is a community devoted to peace, selfless service, and the pursuit of
          self-realization. Rooted in a living spiritual lineage, we offer teachings, retreats, and
          fellowship to seekers from all walks of life.
        </p>
        <p>
          Explore our{' '}
          <Link to="/teachings" className="text-saffron-700 underline">
            teachings
          </Link>
          , browse the{' '}
          <Link to="/books" className="text-saffron-700 underline">
            library
          </Link>
          , or join us at an{' '}
          <Link to="/events" className="text-saffron-700 underline">
            upcoming event
          </Link>
          . To plan a visit or ask a question, please{' '}
          <Link to="/contact" className="text-saffron-700 underline">
            reach out
          </Link>
          .
        </p>
      </div>
    </>
  )
}
