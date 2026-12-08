import type { AppData } from '../types/appData'
import type { Conversation, ConversationView } from '../types/conversation'
import { findConversation } from './conversations'

function toConversationView(data: AppData, conversation: Conversation, userId: number): ConversationView {
  const listing = data.listings.find((item) => item.id === conversation.listingId)
  const category = data.categories.find((item) => item.id === listing?.categoryId)
  const otherPartyId = conversation.buyerId === userId ? conversation.sellerId : conversation.buyerId
  const otherParty = data.users.find((item) => item.id === otherPartyId)
  const buyer = data.users.find((item) => item.id === conversation.buyerId)
  const seller = data.users.find((item) => item.id === conversation.sellerId)
  const messages = data.messages.filter((item) => item.conversationId === conversation.id)

  return {
    ...conversation,
    listing,
    categoryIcon: category?.icon ?? '',
    otherPartyName: otherParty?.fullName ?? '',
    buyerName: buyer?.fullName ?? '',
    sellerName: seller?.fullName ?? '',
    messages,
    unreadCount: messages.filter((item) => item.senderId !== userId && !item.isRead).length,
  }
}

function getLastDate(conversation: ConversationView) {
  return conversation.messages.at(-1)?.createdDate ?? conversation.createdDate
}

export function selectConversations(data: AppData, userId: number): ConversationView[] {
  return data.conversations
    .filter((item) => item.buyerId === userId || item.sellerId === userId)
    .map((item) => toConversationView(data, item, userId))
    .sort((a, b) => getLastDate(b).localeCompare(getLastDate(a)))
}

export function selectConversation(
  data: AppData,
  listingId: number,
  buyerId: number,
  userId: number,
): ConversationView | null {
  const conversation = findConversation(data, listingId, buyerId)

  if (conversation) {
    const isMember = conversation.buyerId === userId || conversation.sellerId === userId
    return isMember ? toConversationView(data, conversation, userId) : null
  }

  const listing = data.listings.find((item) => item.id === listingId)
  const canStart = listing?.status === 'approved' && buyerId === userId && listing.ownerId !== userId
  if (!canStart) return null

  return toConversationView(
    data,
    { id: 0, listingId, buyerId, sellerId: listing.ownerId, createdDate: '' },
    userId,
  )
}

export function selectUnreadMessageCount(data: AppData, userId: number): number {
  return selectConversations(data, userId).reduce((total, item) => total + item.unreadCount, 0)
}
