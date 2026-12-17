import type { AppData } from '../types/appData'
import type { ReviewSummary, ReviewView } from '../types/review'

function hideSurname(fullName: string) {
  const parts = fullName.trim().split(' ')
  if (parts.length < 2) return fullName

  return `${parts.slice(0, -1).join(' ')} ${parts[parts.length - 1].charAt(0)}.`
}

export function selectReviewSummary(data: AppData, sellerId: number): ReviewSummary {
  const reviews = data.reviews.filter((review) => review.sellerId === sellerId)
  if (reviews.length === 0) return { average: null, count: 0 }

  const total = reviews.reduce((sum, review) => sum + review.rating, 0)
  return { average: total / reviews.length, count: reviews.length }
}

export function selectSellerReviews(data: AppData, sellerId: number): ReviewView[] {
  return data.reviews
    .filter((review) => review.sellerId === sellerId)
    .sort((a, b) => b.createdDate.localeCompare(a.createdDate))
    .map((review) => ({
      ...review,
      reviewerName: hideSurname(data.users.find((user) => user.id === review.reviewerId)?.fullName ?? ''),
      listingTitle: data.listings.find((listing) => listing.id === review.listingId)?.title ?? '',
    }))
}
