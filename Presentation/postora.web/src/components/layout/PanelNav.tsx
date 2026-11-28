import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { NavItem } from '../../constants/navigation'

type PanelNavProps = {
  items: NavItem[]
  label: string
}

const baseClass = 'shrink-0 flex items-center gap-3 h-11 px-3.5 rounded-xl text-sm font-medium whitespace-nowrap'
const activeClass = 'bg-primary text-white'
const passiveClass = 'text-primary-dark hover:bg-mint'

function PanelNav({ items, label }: PanelNavProps) {
  const { t } = useTranslation()

  return (
    <nav aria-label={label} className="flex lg:flex-col gap-1 overflow-x-auto">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          className={({ isActive }) => `${baseClass} ${isActive ? activeClass : passiveClass}`}
        >
          <FontAwesomeIcon icon={item.icon} className="w-4" />
          {t(item.labelKey)}
        </NavLink>
      ))}
    </nav>
  )
}

export default PanelNav
