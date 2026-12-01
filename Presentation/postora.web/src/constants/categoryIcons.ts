import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import {
  faCar,
  faHouse,
  faLaptop,
  faCouch,
  faShirt,
  faBicycle,
  faTag,
} from '@fortawesome/free-solid-svg-icons'

export const CATEGORY_ICONS: Record<string, IconDefinition> = {
  car: faCar,
  house: faHouse,
  laptop: faLaptop,
  couch: faCouch,
  shirt: faShirt,
  bicycle: faBicycle,
}

export const DEFAULT_CATEGORY_ICON = faTag

export type CategoryColors = {
  softClass: string
  textClass: string
  borderClass: string
}

const CATEGORY_COLORS: Record<string, CategoryColors> = {
  car: { softClass: 'bg-orange-100', textClass: 'text-orange-600', borderClass: 'hover:border-orange-300' },
  house: { softClass: 'bg-sky-100', textClass: 'text-sky-700', borderClass: 'hover:border-sky-300' },
  laptop: { softClass: 'bg-violet-100', textClass: 'text-violet-700', borderClass: 'hover:border-violet-300' },
  couch: { softClass: 'bg-amber-100', textClass: 'text-amber-700', borderClass: 'hover:border-amber-300' },
  shirt: { softClass: 'bg-pink-100', textClass: 'text-pink-600', borderClass: 'hover:border-pink-300' },
  bicycle: { softClass: 'bg-emerald-100', textClass: 'text-emerald-700', borderClass: 'hover:border-emerald-300' },
}

const DEFAULT_CATEGORY_COLORS: CategoryColors = {
  softClass: 'bg-mint',
  textClass: 'text-primary',
  borderClass: 'hover:border-primary',
}

export function getCategoryColors(iconKey: string): CategoryColors {
  return CATEGORY_COLORS[iconKey] ?? DEFAULT_CATEGORY_COLORS
}