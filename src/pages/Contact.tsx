import { useState } from 'react'
import type { FormEvent } from 'react'
import { useMutation } from '@tanstack/react-query'
import { api } from '../lib/api'
import { apiErrorMessage } from '../lib/errors'
import { useSettings, settingValue } from '../lib/settings'
import type { ContactMessageRequest } from '../lib/types'
import PageHeader from '../components/PageHeader'

const inputClass =
  'w-full rounded-md border border-stone-300 px-3 py-2 text-stone-800 focus:border-saffron-500 focus:outline-none focus:ring-1 focus:ring-saffron-500'

export default function Contact() {
  const { data: settings } = useSettings()
  const email = settingValue(settings, 'contact.email')
  const phone = settingValue(settings, 'contact.phone')
  const address = settingValue(settings, 'contact.address')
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
      <PageHeader title="Contact" subtitle="Reach out with questions or to plan a visit." />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_320px]">
          <div>
            {mutation.isSuccess ? (
              <div className="rounded-lg border border-green-200 bg-green-50 p-6 text-green-800">
                <h2 className="font-serif text-lg font-semibold">Message sent</h2>
                <p className="mt-1 text-sm">
                  Thank you for reaching out. We&apos;ll get back to you soon.
                </p>
              </div>
            ) : (
              <form
                onSubmit={submit}
                className="space-y-4 rounded-lg border border-stone-200 bg-white p-6"
              >
                {mutation.isError && (
                  <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-600">
                    {apiErrorMessage(mutation.error, 'Could not send your message. Please try again.')}
                  </p>
                )}
                <div>
                  <label className="mb-1 block text-sm font-medium text-stone-600">Name</label>
                  <input
                    className={inputClass}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-stone-600">Email</label>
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
                    Subject (optional)
                  </label>
                  <input
                    className={inputClass}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-stone-600">Message</label>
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
                  {mutation.isPending ? 'Sending…' : 'Send message'}
                </button>
              </form>
            )}
          </div>

          {hasContactInfo && (
            <aside>
              <div className="rounded-lg border border-stone-200 bg-white p-6">
                <h2 className="font-serif text-lg font-semibold text-stone-800">
                  Reach us directly
                </h2>
                <ul className="mt-3 space-y-3 text-stone-600">
                  {email && (
                    <li>
                      <span className="block text-xs uppercase tracking-wide text-stone-400">
                        Email
                      </span>
                      <a href={`mailto:${email}`} className="text-saffron-700 hover:underline">
                        {email}
                      </a>
                    </li>
                  )}
                  {phone && (
                    <li>
                      <span className="block text-xs uppercase tracking-wide text-stone-400">
                        Phone
                      </span>
                      <a href={`tel:${phone}`} className="text-saffron-700 hover:underline">
                        {phone}
                      </a>
                    </li>
                  )}
                  {address && (
                    <li>
                      <span className="block text-xs uppercase tracking-wide text-stone-400">
                        Address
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
