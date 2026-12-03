import type { AppData } from '../types/appData'
import type { Conversation, Message, NewMessage, Offer, OfferStatus } from '../types/conversation'
import { nextId } from '../utils/nextId'
import { canAnswerOffer, canSendOffer, isValidOfferPrice } from '../utils/offerRules'

export function findConversation(data: AppData, listingId: number, buyerId: number) {
  return data.conversations.find((item) => item.listingId === listingId && item.buyerId === buyerId)
}

function setOfferStatus(message: Message, status: OfferStatus): Message {
  return message.offer ? { ...message, offer: { ...message.offer, status } } : message
}

export function sendMessage(state: AppData, newMessage: NewMessage, offer?: Offer): AppData {
  const { listingId, buyerId, senderId, text, date } = newMessage
  const listing = state.listings.find((item) => item.id === listingId)
  const existing = findConversation(state, listingId, buyerId)

  if (!listing || listing.ownerId === buyerId) return state
  if (!existing && (listing.status !== 'approved' || senderId !== buyerId)) return state

  const conversation: Conversation = existing ?? {
    id: nextId(state.conversations),
    listingId,
    buyerId,
    sellerId: listing.ownerId,
    createdDate: date,
  }

  const message: Message = {
    id: nextId(state.messages),
    conversationId: conversation.id,
    senderId,
    text,
    offer,
    isRead: false,
    createdDate: date,
  }

  return {
    ...state,
    conversations: existing ? state.conversations : [...state.conversations, conversation],
    messages: [...state.messages, message],
  }
}

export function sendOffer(state: AppData, newMessage: NewMessage, price: number): AppData {
  const { listingId, buyerId, senderId } = newMessage
  const listing = state.listings.find((item) => item.id === listingId)
  const conversation = findConversation(state, listingId, buyerId)
  const messages = state.messages.filter((item) => item.conversationId === conversation?.id)

  if (listing?.status !== 'approved' || !isValidOfferPrice(price, listing.price)) return state
  if (!canSendOffer(messages, senderId)) return state

  const nextState = sendMessage(state, newMessage, { price, status: 'pending' })

  return {
    ...nextState,
    messages: nextState.messages.map((item) =>
      item.conversationId === conversation?.id && canAnswerOffer(item, senderId)
        ? setOfferStatus(item, 'countered')
        : item,
    ),
  }
}

export function answerOffer(
  state: AppData,
  messageId: number,
  userId: number,
  status: 'accepted' | 'rejected',
): AppData {
  const message = state.messages.find((item) => item.id === messageId)
  if (!message || !canAnswerOffer(message, userId)) return state

  return {
    ...state,
    messages: state.messages.map((item) => (item.id === messageId ? setOfferStatus(item, status) : item)),
  }
}

export function markConversationRead(state: AppData, conversationId: number, userId: number): AppData {
  return {
    ...state,
    messages: state.messages.map((item) =>
      item.conversationId === conversationId && item.senderId !== userId ? { ...item, isRead: true } : item,
    ),
  }
}