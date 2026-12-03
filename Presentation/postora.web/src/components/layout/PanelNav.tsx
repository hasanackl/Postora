import { useEffect, useRef } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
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
  const { pathname } = useLocation()
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const nav = navRef.current
    const active = nav?.querySelector<HTMLElement>('[aria-current="page"]')
    if (!nav || !active) return

    nav.scrollLeft = active.offsetLeft - (nav.clientWidth - active.clientWidth) / 2
  }, [pathname])

  return (
    <nav ref={navRef} aria-label={label} className="relative flex lg:flex-col gap-1 overflow-x-auto no-scrollbar">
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
