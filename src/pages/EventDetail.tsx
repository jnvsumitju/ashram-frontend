import { useState } from 'react'
import type { FormEvent } from 'react'
import { useMutation, useQuery } from '@tanstack/react-query'
import { Link, useParams } from 'react-router-dom'
import { api, assetUrl } from '../lib/api'
import type { AshramEvent, EventRegistrationRequest } from '../lib/types'
import { formatDateTime } from '../lib/format'
import { apiErrorMessage } from '../lib/errors'
import { ErrorState, Loading } from '../components/states'
import { useI18n } from '../lib/i18n'

const inputClass =
  'w-full rounded-md border border-stone-300 px-3 py-2 text-stone-800 focus:border-saffron-500 focus:outline-none focus:ring-1 focus:ring-saffron-500'

function RsvpForm({ slug }: { slug: string }) {
  const { t } = useI18n()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [guests, setGuests] = useState(1)
  const [message, setMessage] = useState('')

  const mutation = useMutation({
    mutationFn: async (body: EventRegistrationRequest) =>
      (await api.post(`/public/events/${slug}/registrations`, body)).data,
  })

  function submit(e: FormEvent) {
    e.preventDefault()
    mutation.mutate({ name, email, phone: phone || undefined, guests, message: message || undefined })
  }

  if (mutation.isSuccess) {
    return (
      <div className="rounded-lg border border-green-200 bg-green-50 p-6 text-green-800">
        <h3 className="font-serif text-lg font-semibold">{t('event.rsvp.success.title')}</h3>
        <p className="mt-1 text-sm">{t('event.rsvp.success.body')}</p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-lg border border-stone-200 bg-white p-6">
      <h3 className="font-serif text-xl font-semibold text-stone-800">{t('event.rsvp.title')}</h3>
      {mutation.isError && (
        <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-600">
          {apiErrorMessage(mutation.error, t('event.rsvp.error'))}
        </p>
      )}
      <div>
        <label className="mb-1 block text-sm font-medium text-stone-600">{t('form.name')}</label>
        <input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} required />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-stone-600">{t('form.email')}</label>
        <input
          type="email"
          className={inputClass}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-stone-600">{t('form.phone')}</label>
          <input className={inputClass} value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-stone-600">
            {t('event.rsvp.guests')}
          </label>
          <input
            type="number"
            min={1}
            className={inputClass}
            value={guests}
            onChange={(e) => setGuests(Math.max(1, Number(e.target.value) || 1))}
          />
        </div>
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-stone-600">
          {t('event.rsvp.message')}
        </label>
        <textarea
          rows={3}
          className={inputClass}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>
      <button
        type="submit"
        disabled={mutation.isPending}
        className="w-full rounded-md bg-saffron-600 px-5 py-2.5 font-medium text-white transition-colors hover:bg-saffron-700 disabled:opacity-60"
      >
        {mutation.isPending ? t('event.rsvp.submitting') : t('event.rsvp.submit')}
      </button>
    </form>
  )
}

export default function EventDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { t, L } = useI18n()
  const { data, isLoading, isError } = useQuery({
    queryKey: ['public-event', slug],
    queryFn: async () => (await api.get<AshramEvent>(`/public/events/${slug}`)).data,
    enabled: !!slug,
  })

  if (isLoading) return <Loading />
  if (isError || !data) return <ErrorState label={t('event.notFound')} />

  const isPast = new Date(data.startAt).getTime() < Date.now()

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <Link to="/events" className="text-sm text-saffron-700 hover:underline">
        {t('event.back')}
      </Link>
      {data.coverImageUrl && (
        <img
          src={assetUrl(data.coverImageUrl)}
          alt={L(data.title, data.titleHi)}
          className="mt-6 max-h-80 w-full rounded-lg border border-stone-200 object-cover"
        />
      )}
      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-stone-800">
            {L(data.title, data.titleHi)}
          </h1>
          <dl className="mt-4 space-y-1 text-stone-600">
            <div>
              <span className="font-medium text-stone-800">{t('event.when')}</span>
              {formatDateTime(data.startAt)}
              {data.endAt && <span> – {formatDateTime(data.endAt)}</span>}
            </div>
            {L(data.location, data.locationHi) && (
              <div>
                <span className="font-medium text-stone-800">{t('event.where')}</span>
                {L(data.location, data.locationHi)}
              </div>
            )}
          </dl>
          {L(data.description, data.descriptionHi) && (
            <p className="mt-6 whitespace-pre-wrap leading-relaxed text-stone-700">
              {L(data.description, data.descriptionHi)}
            </p>
          )}
        </div>
        <aside>
          {data.registrationEnabled && !isPast ? (
            <RsvpForm slug={data.slug} />
          ) : (
            <div className="rounded-lg border border-stone-200 bg-stone-50 p-6 text-stone-500">
              {isPast ? t('event.pastNotice') : t('event.registrationClosed')}
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}
