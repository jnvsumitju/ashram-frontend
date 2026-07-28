import { useState } from 'react'
import type { FormEvent } from 'react'
import { useMutation } from '@tanstack/react-query'
import { api } from '../lib/api'
import { apiErrorMessage } from '../lib/errors'
import { useSettings, settingValue, localizedSetting } from '../lib/settings'
import type { ContactMessageRequest } from '../lib/types'
import PageHeader from '../components/PageHeader'
import { useI18n } from '../lib/i18n'

const inputClass =
  'w-full rounded-md border border-stone-300 px-3 py-2 text-stone-800 focus:border-saffron-500 focus:outline-none focus:ring-1 focus:ring-saffron-500'

export default function Contact() {
  const { t, lang } = useI18n()
  const { data: settings } = useSettings()
  const email = settingValue(settings, 'contact.email')
  const phone = settingValue(settings, 'contact.phone')
  const address = localizedSetting(settings, 'contact.address', lang)
  const hasContactInfo = email || phone || address

  const [name, setName] = useState('')
  const [fromEmail, setFromEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')

  const mutation = useMutation({
    mutationFn: async (body: ContactMessageRequest) =>
      (await api.post('/public/contact', body)).data,
  })

  function submit(e: FormEvent) {
    e.preventDefault()
    mutation.mutate({ name, email: fromEmail, subject: subject || undefined, message })
  }

  return (
    <>
      <PageHeader title={t('contact.title')} subtitle={t('contact.subtitle')} />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_320px]">
          <div>
            {mutation.isSuccess ? (
              <div className="rounded-lg border border-green-200 bg-green-50 p-6 text-green-800">
                <h2 className="font-serif text-lg font-semibold">{t('contact.success.title')}</h2>
                <p className="mt-1 text-sm">{t('contact.success.body')}</p>
              </div>
            ) : (
              <form
                onSubmit={submit}
                className="space-y-4 rounded-lg border border-stone-200 bg-white p-6"
              >
                {mutation.isError && (
                  <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-600">
                    {apiErrorMessage(mutation.error, t('contact.error'))}
                  </p>
                )}
                <div>
                  <label className="mb-1 block text-sm font-medium text-stone-600">
                    {t('form.name')}
                  </label>
                  <input
                    className={inputClass}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-stone-600">
                    {t('form.email')}
                  </label>
                  <input
                    type="email"
                    className={inputClass}
                    value={fromEmail}
                    onChange={(e) => setFromEmail(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-stone-600">
                    {t('contact.subject')}
                  </label>
                  <input
                    className={inputClass}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-stone-600">
                    {t('form.message')}
                  </label>
                  <textarea
                    rows={6}
                    className={inputClass}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={mutation.isPending}
                  className="rounded-md bg-saffron-600 px-5 py-2.5 font-medium text-white transition-colors hover:bg-saffron-700 disabled:opacity-60"
                >
                  {mutation.isPending ? t('contact.sending') : t('contact.send')}
                </button>
              </form>
            )}
          </div>

          {hasContactInfo && (
            <aside>
              <div className="rounded-lg border border-stone-200 bg-white p-6">
                <h2 className="font-serif text-lg font-semibold text-stone-800">
                  {t('contact.direct.title')}
                </h2>
                <ul className="mt-3 space-y-3 text-stone-600">
                  {email && (
                    <li>
                      <span className="block text-xs uppercase tracking-wide text-stone-400">
                        {t('form.email')}
                      </span>
                      <a href={`mailto:${email}`} className="text-saffron-700 hover:underline">
                        {email}
                      </a>
                    </li>
                  )}
                  {phone && (
                    <li>
                      <span className="block text-xs uppercase tracking-wide text-stone-400">
                        {t('form.phone')}
                      </span>
                      <a href={`tel:${phone}`} className="text-saffron-700 hover:underline">
                        {phone}
                      </a>
                    </li>
                  )}
                  {address && (
                    <li>
                      <span className="block text-xs uppercase tracking-wide text-stone-400">
                        {t('contact.label.address')}
                      </span>
                      <span className="whitespace-pre-wrap">{address}</span>
                    </li>
                  )}
                </ul>
              </div>
            </aside>
          )}
        </div>
      </div>
    </>
  )
}
