import { useI18n } from '../lib/i18n'

export function Loading({ label }: { label?: string }) {
  const { t } = useI18n()
  return <div className="py-20 text-center text-stone-400">{label ?? t('common.loading')}</div>
}

export function ErrorState({ label }: { label?: string }) {
  const { t } = useI18n()
  return <div className="py-20 text-center text-red-500">{label ?? t('common.error')}</div>
}

export function EmptyState({ label }: { label?: string }) {
  const { t } = useI18n()
  return (
    <div className="rounded-md border border-dashed border-stone-300 bg-white p-10 text-center text-stone-400">
      {label ?? t('common.empty')}
    </div>
  )
}
