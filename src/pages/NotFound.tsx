import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-24 text-center">
      <h1 className="font-serif text-4xl font-semibold text-stone-800">404</h1>
      <p className="mt-3 text-stone-600">This page could not be found.</p>
      <Link to="/" className="mt-6 inline-block text-saffron-700 hover:underline">
        Return home
      </Link>
    </div>
  )
}
