import { useState } from 'react'
import type { FormEvent } from 'react'
import { useMutation } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { api } from '../lib/api'
import { apiErrorMessage } from '../lib/errors'
import { useSettings, settingValue, localizedSetting } from '../lib/settings'
import { useI18n } from '../lib/i18n'

function NewsletterSignup() {
  const { t } = useI18n()
  const [email, setEmail] = useState('')
  const mutation = useMutation({
    mutationFn: async (value: string) =>
      (await api.post('/public/newsletter', { email: value })).data,
  })

  function submit(e: FormEvent) {
    e.preventDefault()
    mutation.mutate(email)
  }

  return (
    <div>
      <h3 className="font-serif text-base font-semibold text-stone-800">
        {t('footer.newsletter.title')}
      </h3>
      <p className="mt-1 text-sm text-stone-500">{t('footer.newsletter.subtitle')}</p>
      {mutation.isSuccess ? (
        <p className="mt-3 rounded-md bg-green-50 px-3 py-2 text-sm text-green-700">
          {t('footer.newsletter.success')}
        </p>
      ) : (
        <form onSubmit={submit} className="mt-3 flex gap-2">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="min-w-0 flex-1 rounded-md border border-stone-300 px-3 py-2 text-sm focus:border-saffron-500 focus:outline-none focus:ring-1 focus:ring-saffron-500"
          />
          <button
            type="submit"
            disabled={mutation.isPending}
            className="rounded-md bg-saffron-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-saffron-700 disabled:opacity-60"
          >
            {mutation.isPending ? '…' : t('footer.newsletter.subscribe')}
          </button>
        </form>
      )}
      {mutation.isError && (
        <p className="mt-2 text-sm text-red-600">
          {apiErrorMessage(mutation.error, t('footer.newsletter.error'))}
        </p>
      )}
    </div>
  )
}

export default function Footer() {
  const { data: settings } = useSettings()
  const { t, lang } = useI18n()
  const title = localizedSetting(settings, 'site.title', lang) ?? 'Ashram'
  const tagline = localizedSetting(settings, 'site.tagline', lang)
  const email = settingValue(settings, 'contact.email')
  const phone = settingValue(settings, 'contact.phone')
  const address = localizedSetting(settings, 'contact.address', lang)
  const socials = [
    { label: 'Facebook', url: settingValue(settings, 'social.facebook') },
    { label: 'Instagram', url: settingValue(settings, 'social.instagram') },
    { label: 'YouTube', url: settingValue(settings, 'social.youtube') },
  ].filter((s): s is { label: string; url: string } => !!s.url)

  return (
    <footer className="border-t border-stone-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <h3 className="font-serif text-lg font-semibold text-saffron-700">{title}</h3>
            {tagline && <p className="mt-1 text-sm text-stone-500">{tagline}</p>}
            {socials.length > 0 && (
              <div className="mt-4 flex gap-4 text-sm">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-stone-600 transition-colors hover:text-saffron-700"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div>
            <h3 className="font-serif text-base font-semibold text-stone-800">
              {t('footer.contact')}
            </h3>
            <ul className="mt-2 space-y-1 text-sm text-stone-500">
              {email && (
                <li>
                  <a href={`mailto:${email}`} className="hover:text-saffron-700">
                    {email}
                  </a>
                </li>
              )}
              {phone && (
                <li>
                  <a href={`tel:${phone}`} className="hover:text-saffron-700">
                    {phone}
                  </a>
                </li>
              )}
              {address && <li className="whitespace-pre-wrap">{address}</li>}
              <li>
                <Link to="/contact" className="text-saffron-700 hover:underline">
                  {t('footer.sendMessage')}
                </Link>
              </li>
            </ul>
          </div>

          <NewsletterSignup />
        </div>

        <div className="mt-10 border-t border-stone-100 pt-6 text-sm text-stone-400">
          &copy; {new Date().getFullYear()} {title}. {t('footer.rights')}
        </div>
      </div>
    </footer>
  )
}
