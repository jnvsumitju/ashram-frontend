import { Link } from 'react-router-dom'
import { useI18n } from '../lib/i18n'

export default function NotFound() {
  const { t } = useI18n()
  return (
    <div className="mx-auto max-w-6xl px-4 py-24 text-center">
      <h1 className="font-serif text-4xl font-semibold text-stone-800">404</h1>
      <p className="mt-3 text-stone-600">{t('page.notFound')}</p>
      <Link to="/" className="mt-6 inline-block text-saffron-700 hover:underline">
        {t('notFound.home')}
      </Link>
    </div>
  )
}
