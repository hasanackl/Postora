export type Review = {
  id: number
  orderId: number
  listingId: number
  reviewerId: number
  sellerId: number
  rating: number
  text: string
  createdDate: string
}

export type ReviewView = Review & {
  reviewerName: string
  listingTitle: string
}

export type ReviewSummary = {
  average: number | null
  count: number
}
