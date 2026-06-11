import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import { useSettings, settingValue } from '../lib/settings'

function useDocumentMeta() {
  const { data: settings } = useSettings()
  useEffect(() => {
    document.title = settingValue(settings, 'site.title') ?? 'Ashram'
    const description = settingValue(settings, 'site.description')
    if (description) {
      let tag = document.querySelector('meta[name="description"]')
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute('name', 'description')
        document.head.appendChild(tag)
      }
      tag.setAttribute('content', description)
    }
  }, [settings])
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
