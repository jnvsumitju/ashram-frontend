import { NavLink } from 'react-router-dom'
import { useSettings, localizedSetting } from '../lib/settings'
import { useI18n, type TKey } from '../lib/i18n'
import LangSwitch from './LangSwitch'

const links: { to: string; labelKey: TKey; end?: boolean }[] = [
  { to: '/', labelKey: 'nav.home', end: true },
  { to: '/books', labelKey: 'nav.books' },
  { to: '/videos', labelKey: 'nav.videos' },
  { to: '/events', labelKey: 'nav.events' },
  { to: '/sadgurus', labelKey: 'nav.sadgurus' },
  { to: '/gallery', labelKey: 'nav.gallery' },
  { to: '/about', labelKey: 'nav.about' },
  { to: '/contact', labelKey: 'nav.contact' },
]

export default function Navbar() {
  const { data: settings } = useSettings()
  const { t, lang } = useI18n()
  const title = localizedSetting(settings, 'site.title', lang) ?? 'Ashram'
  return (
    <header className="border-b border-stone-200 bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <NavLink to="/" className="flex-none font-serif text-xl font-semibold text-saffron-700">
          {title}
        </NavLink>
        <div className="flex items-center gap-4">
          <ul className="flex flex-wrap items-center justify-end gap-x-6 gap-y-2 text-sm">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.end}
                  className={({ isActive }) =>
                    isActive
                      ? 'font-medium text-saffron-700'
                      : 'text-stone-600 transition-colors hover:text-saffron-700'
                  }
                >
                  {t(l.labelKey)}
                </NavLink>
              </li>
            ))}
          </ul>
          <LangSwitch />
        </div>
      </nav>
    </header>
  )
}
