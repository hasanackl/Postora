import type { AppData } from '../types/appData'
import type { Review } from '../types/review'
import { nextId } from '../utils/nextId'
import { canReviewOrder, isValidRating } from '../utils/reviewRules'

export function addReview(
  state: AppData,
  orderId: number,
  userId: number,
  rating: number,
  text: string,
  date: string,
): AppData {
  const order = state.orders.find((item) => item.id === orderId)
  const existing = state.reviews.find((item) => item.orderId === orderId)
  if (!order || order.buyerId !== userId) return state
  if (!canReviewOrder(order, existing) || !isValidRating(rating)) return state

  const review: Review = {
    id: nextId(state.reviews),
    orderId: order.id,
    listingId: order.listingId,
    reviewerId: userId,
    sellerId: order.sellerId,
    rating,
    text,
    createdDate: date,
  }

  return {
    ...state,
    reviews: [...state.reviews, review],
    notifications: [
      ...state.notifications,
      {
        id: nextId(state.notifications),
        userId: order.sellerId,
        type: 'reviewReceived',
        listingId: order.listingId,
        orderId: order.id,
        isRead: false,
        createdDate: date,
      },
    ],
  }
}
