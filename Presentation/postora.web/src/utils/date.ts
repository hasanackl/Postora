import type { TFunction } from 'i18next'

const DAY = 24 * 60 * 60 * 1000

export function getDaysAgo(date: string): number {
  const diff = Date.now() - new Date(date).getTime()
  return Math.max(0, Math.floor(diff / DAY))
}

export function formatDate(date: string, language: string): string {
  const locale = language === 'tr' ? 'tr-TR' : 'en-US'

  return new Date(date).toLocaleDateString(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function formatRelativeDay(date: string, t: TFunction): string {
  const days = getDaysAgo(date)

  if (days === 0) return t('listing.today')
  if (days === 1) return t('listing.yesterday')
  return t('listing.daysAgo', { count: days })
}

export function formatDateTime(date: string, language: string): string {
  const locale = language === 'tr' ? 'tr-TR' : 'en-US'

  return new Date(date).toLocaleString(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
