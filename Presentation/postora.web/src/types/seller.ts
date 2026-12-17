import type { ListingView } from './listing'
import type { ReviewSummary, ReviewView } from './review'

export type SellerProfile = {
  id: number
  fullName: string
  cityName: string
  memberSince: number
  soldCount: number
  replyHours: number | null
  listings: ListingView[]
  reviewSummary: ReviewSummary
  reviews: ReviewView[]
}
