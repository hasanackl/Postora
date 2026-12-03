import { useTranslation } from 'react-i18next'
import type { ListingStatus } from '../../types/listing'
import type { StatusCount } from '../../types/dashboard'

type StatusTabsProps = {
  current: ListingStatus | null
  total: number
  counts: StatusCount[]
  onChange: (status: ListingStatus | null) => void
}

type TabItem = {
  status: ListingStatus | null
  count: number
}

const tabClass = 'shrink-0 h-9 pointer-coarse:h-11 px-3.5 rounded-full text-sm font-medium whitespace-nowrap inline-flex items-center gap-2'
const activeClass = 'bg-primary text-white'
const passiveClass = 'bg-white border border-line text-primary-dark hover:bg-mint'

function StatusTabs({ current, total, counts, onChange }: StatusTabsProps) {
  const { t } = useTranslation()
  const items: TabItem[] = [{ status: null, count: total }, ...counts]

  return (
    <div role="group" aria-label={t('myListings.filterLabel')} className="flex gap-2 overflow-x-auto no-scrollbar">
      {items.map(({ status, count }) => {
        const isActive = status === current

        return (
          <button
            key={status ?? 'all'}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(status)}
            className={`${tabClass} ${isActive ? activeClass : passiveClass}`}
          >
            {status ? t(`status.${status}`) : t('myListings.all')}
            <span className={`text-xs ${isActive ? 'text-white/80' : 'text-muted'}`}>{count}</span>
          </button>
        )
      })}
    </div>
  )
}

export default StatusTabs
