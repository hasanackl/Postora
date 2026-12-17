import type { AppData } from '../types/appData'
import type { SellerProfile } from '../types/seller'
import { selectApprovedListings } from './selectors'
import { selectReviewSummary, selectSellerReviews } from './reviewSelectors'

const HOUR = 60 * 60 * 1000

function getReplyHours(data: AppData, sellerId: number): number | null {
  const delays: number[] = []

  for (const conversation of data.conversations) {
    if (conversation.sellerId !== sellerId) continue

    const messages = data.messages.filter((item) => item.conversationId === conversation.id)
    let waitingSince: string | null = null

    for (const message of messages) {
      if (message.senderId !== sellerId) {
        waitingSince = waitingSince ?? message.createdDate
      } else if (waitingSince) {
        delays.push(new Date(message.createdDate).getTime() - new Date(waitingSince).getTime())
        waitingSince = null
      }
    }
  }

  if (delays.length === 0) return null

  const total = delays.reduce((sum, delay) => sum + delay, 0)
  return Math.max(1, Math.round(total / delays.length / HOUR))
}

export function selectSellerProfile(data: AppData, sellerId: number): SellerProfile | null {
  const seller = data.users.find((user) => user.id === sellerId && user.isActive)
  if (!seller) return null

  return {
    id: seller.id,
    fullName: seller.fullName,
    cityName: data.cities.find((city) => city.id === seller.cityId)?.name ?? '',
    memberSince: new Date(seller.createdDate).getFullYear(),
    soldCount: data.orders.filter((order) => order.sellerId === sellerId && order.status === 'approved').length,
    replyHours: getReplyHours(data, sellerId),
    listings: selectApprovedListings(data).filter((listing) => listing.ownerId === sellerId),
    reviewSummary: selectReviewSummary(data, sellerId),
    reviews: selectSellerReviews(data, sellerId),
  }
}
