import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { NavItem } from '../../constants/navigation'

type PanelNavProps = {
  items: NavItem[]
  label: string
}

const baseClass = 'flex items-center gap-3 h-11 px-3.5 rounded-xl text-sm font-medium transition'
const activeClass = 'bg-primary text-white shadow-md shadow-primary/25'
const passiveClass = 'text-primary-dark hover:bg-mint hover:translate-x-1'

function PanelNav({ items, label }: PanelNavProps) {
  const { t } = useTranslation()

  return (
    <nav aria-label={label} className="flex flex-col gap-1">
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
