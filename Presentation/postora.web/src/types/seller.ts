import type { ListingView } from './listing'

export type SellerProfile = {
  id: number
  fullName: string
  cityName: string
  memberSince: number
  soldCount: number
  replyHours: number | null
  listings: ListingView[]
}
