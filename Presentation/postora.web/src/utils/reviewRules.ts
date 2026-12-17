import type { Order } from '../types/order'
import type { Review } from '../types/review'

export const MAX_RATING = 5

export function canReviewOrder(order: Order, review?: Review) {
  return order.status === 'approved' && !review
}

export function isValidRating(rating: number) {
  return Number.isInteger(rating) && rating >= 1 && rating <= MAX_RATING
}

export function formatRating(rating: number, language: string) {
  return rating.toLocaleString(language, { minimumFractionDigits: 1, maximumFractionDigits: 1 })
}
