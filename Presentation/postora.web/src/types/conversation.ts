import type { Listing } from './listing'
import type { Availability } from './appointment'

export type Conversation = {
  id: number
  listingId: number
  buyerId: number
  sellerId: number
  availability?: Availability
  createdDate: string
}

export type OfferStatus = 'pending' | 'accepted' | 'rejected' | 'countered' | 'sellerAccepted'

export type Offer = {
  price: number
  status: OfferStatus
}

export type Message = {
  id: number
  conversationId: number
  senderId: number
  text: string
  offer?: Offer
  isRead: boolean
  createdDate: string
}

export type NewMessage = {
  listingId: number
  buyerId: number
  senderId: number
  text: string
  date: string
}

export type ConversationView = Conversation & {
  listing?: Listing
  categoryIcon: string
  otherPartyName: string
  buyerName: string
  sellerName: string
  messages: Message[]
  unreadCount: number
}
