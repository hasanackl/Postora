import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'

export type StatTone = 'green' | 'rose' | 'orange' | 'sky'

const TONE_CLASSES: Record<StatTone, string> = {
  green: 'bg-mint text-primary',
  rose: 'bg-rose-100 text-rose-600',
  orange: 'bg-orange-100 text-orange-600',
  sky: 'bg-sky-100 text-sky-700',
}

type StatCardProps = {
  icon: IconDefinition
  label: string
  value: number
  to?: string
  tone?: StatTone
}

const cardClass =
  'group relative flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 p-4 rounded-2xl bg-white border border-line shadow-sm'

function StatCard({ icon, label, value, to, tone = 'green' }: StatCardProps) {
  const content = (
    <>
      <span className={`w-12 h-12 shrink-0 rounded-2xl grid place-items-center text-lg ${TONE_CLASSES[tone]}`}>
        <FontAwesomeIcon icon={icon} />
      </span>
      <div className="min-w-0">
        <p className="text-sm text-muted sm:truncate">{label}</p>
        <p className="font-heading text-[28px] leading-tight font-bold">{value}</p>
      </div>
    </>
  )

  if (to) {
    return (
      <Link
        to={to}
        className={`${cardClass} transition hover:-translate-y-1 hover:shadow-lg hover:border-sage`}
      >
        {content}
        <FontAwesomeIcon
          icon={faArrowRight}
          className="absolute top-4 right-4 text-sm text-muted opacity-0 transition group-hover:opacity-100"
        />
      </Link>
    )
  }

  return <div className={cardClass}>{content}</div>
}

export default StatCard