import type { ReviewSummary } from './review'

export type ListingStatus = 'draft' | 'pending' | 'approved' | 'rejected' | 'archived' | 'sold'

export type Listing = {
  id: number
  title: string
  description: string
  price: number
  categoryId: number
  subcategoryId: number
  cityId: number
  districtId: number
  ownerId: number
  photos: string[]
  status: ListingStatus
  rejectReason?: string
  createdDate: string
  updatedDate: string
}

export type ListingView = Listing & {
  categoryNameTr: string
  categoryNameEn: string
  categorySlug: string
  categoryIcon: string
  subcategoryNameTr: string
  subcategoryNameEn: string
  subcategorySlug: string
  cityName: string
  allowsOrder: boolean
  districtName: string
}

export type ListingDetail = ListingView & {
  sellerName: string
  sellerPhone: string
  sellerMemberSince: number
  sellerListingCount: number
  sellerReviews: ReviewSummary
}

export type ModerationListing = ListingView & {
  ownerName: string
}

export type ModerationFilter = ListingStatus | 'all'
