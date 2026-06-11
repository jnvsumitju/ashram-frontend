export default function PageHeader({
  title,
  subtitle,
}: {
  title: string
  subtitle?: string
}) {
  return (
    <div className="border-b border-stone-200 bg-gradient-to-b from-saffron-50 to-stone-50">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <h1 className="font-serif text-3xl font-semibold text-stone-800 sm:text-4xl">
          {title}
        </h1>
        {subtitle && <p className="mt-2 max-w-2xl text-stone-600">{subtitle}</p>}
      </div>
    </div>
  )
}
