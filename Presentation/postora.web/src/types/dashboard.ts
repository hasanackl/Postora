import type { ListingStatus, ModerationListing } from './listing'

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

export type AdminDashboard = {
  pendingListingCount: number
  approvedListingCount: number
  activeUserCount: number
  pendingOrderCount: number
  statusCounts: StatusCount[]
  pendingListings: ModerationListing[]
}
