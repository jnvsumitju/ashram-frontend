import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import { useSettings, localizedSetting } from '../lib/settings'
import { useI18n } from '../lib/i18n'

function useDocumentMeta() {
  const { data: settings } = useSettings()
  const { lang } = useI18n()
  useEffect(() => {
    document.title = localizedSetting(settings, 'site.title', lang) ?? 'Ashram'
    const description = localizedSetting(settings, 'site.description', lang)
    if (description) {
      let tag = document.querySelector('meta[name="description"]')
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute('name', 'description')
        document.head.appendChild(tag)
      }
      tag.setAttribute('content', description)
    }
  }, [settings, lang])
}

export default function Layout() {
  useDocumentMeta()
  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-stone-800">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
