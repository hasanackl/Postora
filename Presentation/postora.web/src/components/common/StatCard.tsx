import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'

type StatCardProps = {
  icon: IconDefinition
  label: string
  value: number
  to?: string
}

const cardClass = 'flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 p-4 rounded-2xl bg-white border border-line'

function StatCard({ icon, label, value, to }: StatCardProps) {
  const content = (
    <>
      <span className="w-11 h-11 shrink-0 rounded-xl bg-mint text-primary grid place-items-center text-lg">
        <FontAwesomeIcon icon={icon} />
      </span>
      <div className="min-w-0">
        <p className="text-sm text-muted sm:truncate">{label}</p>
        <p className="font-heading text-2xl font-bold">{value}</p>
      </div>
    </>
  )

  if (to) {
    return (
      <Link to={to} className={`${cardClass} hover:border-primary transition-colors`}>
        {content}
      </Link>
    )
  }

  return <div className={cardClass}>{content}</div>
}

export default StatCard