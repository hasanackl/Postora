import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import {
  faGauge,
  faPlus,
  faList,
  faBoxOpen,
  faClipboardCheck,
  faUsers,
  faChartColumn,
  faClockRotateLeft,
  faGear,
} from '@fortawesome/free-solid-svg-icons'
import { faHeart, faBell, faUser, faComments } from '@fortawesome/free-regular-svg-icons'

export type NavItem = {
  to: string
  labelKey: string
  icon: IconDefinition
  end?: boolean
}

export const USER_NAV_ITEMS: NavItem[] = [
  { to: '/dashboard', labelKey: 'userNav.dashboard', icon: faGauge },
  { to: '/my-listings/new', labelKey: 'userNav.newListing', icon: faPlus },
  { to: '/my-listings', labelKey: 'userNav.myListings', icon: faList, end: true },
  { to: '/favorites', labelKey: 'userNav.favorites', icon: faHeart },
  { to: '/orders', labelKey: 'userNav.orders', icon: faBoxOpen },
  { to: '/messages', labelKey: 'userNav.messages', icon: faComments },
  { to: '/notifications', labelKey: 'userNav.notifications', icon: faBell },
  { to: '/profile', labelKey: 'userNav.profile', icon: faUser },
]

export const ADMIN_NAV_ITEMS: NavItem[] = [
  { to: '/admin', labelKey: 'adminNav.dashboard', icon: faGauge, end: true },
  { to: '/admin/listings', labelKey: 'adminNav.listings', icon: faClipboardCheck },
  { to: '/admin/users', labelKey: 'adminNav.users', icon: faUsers },
  { to: '/admin/orders', labelKey: 'adminNav.orders', icon: faBoxOpen },
  { to: '/admin/reports', labelKey: 'adminNav.reports', icon: faChartColumn },
  { to: '/admin/audit-log', labelKey: 'adminNav.auditLog', icon: faClockRotateLeft },
  { to: '/admin/settings', labelKey: 'adminNav.settings', icon: faGear },
]
