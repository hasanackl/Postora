import type { ListingStatus } from './listing'

export type StatusCount = {
  status: ListingStatus
  count: number
}

export type UserDashboard = {
  listingCount: number
  statusCounts: StatusCount[]
  favoriteCount: number
  orderCount: number
  unreadNotificationCount: number
}
