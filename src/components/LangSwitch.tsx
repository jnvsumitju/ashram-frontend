import { useI18n, type Lang } from '../lib/i18n'

const options: { value: Lang; label: string }[] = [
  { value: 'hi', label: 'हिं' },
  { value: 'en', label: 'EN' },
]

/** Compact Hindi/English toggle for the public site header. */
export default function LangSwitch() {
  const { lang, setLang, t } = useI18n()
  return (
    <div
      role="group"
      aria-label={t('lang.label')}
      className="flex items-center gap-0.5 rounded-md border border-stone-200 p-0.5"
    >
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => setLang(o.value)}
          aria-pressed={lang === o.value}
          className={
            lang === o.value
              ? 'rounded bg-saffron-600 px-2 py-0.5 text-xs font-medium text-white'
              : 'rounded px-2 py-0.5 text-xs font-medium text-stone-600 transition-colors hover:text-saffron-700'
          }
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
