import type { AppData } from '../types/appData'
import type { Conversation, Message, NewMessage, Offer, OfferStatus } from '../types/conversation'
import { nextId } from '../utils/nextId'
import { canAnswerOffer, canSendOffer, isValidOfferPrice, canConfirmOffer } from '../utils/offerRules'
import type { NotificationType } from '../types/notification'
import { formatPrice } from '../utils/formatPrice'
import type { Listing } from '../types/listing'

export function findConversation(data: AppData, listingId: number, buyerId: number) {
  return data.conversations.find((item) => item.listingId === listingId && item.buyerId === buyerId)
}

export function getOrderPrice(data: AppData, listing: Listing, buyerId: number) {
  const conversation = findConversation(data, listing.id, buyerId)
  const accepted = data.messages.find(
    (item) => item.conversationId === conversation?.id && item.offer?.status === 'accepted',
  )

  return Math.min(accepted?.offer?.price ?? listing.price, listing.price)
}

function setOfferStatus(message: Message, status: OfferStatus): Message {
  return message.offer ? { ...message, offer: { ...message.offer, status } } : message
}

function notifyOffer(
  state: AppData,
  type: NotificationType,
  conversation: Conversation,
  senderId: number,
  price: number,
  date: string,
): AppData {
  const { listingId, buyerId, sellerId } = conversation

  return {
    ...state,
    notifications: [
      ...state.notifications,
      {
        id: nextId(state.notifications),
        userId: senderId === buyerId ? sellerId : buyerId,
        type,
        listingId,
        buyerId,
        note: formatPrice(price),
        isRead: false,
        createdDate: date,
      },
    ],
  }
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
  const { listingId, buyerId, senderId, date } = newMessage
  const listing = state.listings.find((item) => item.id === listingId)
  const conversation = findConversation(state, listingId, buyerId)
  const messages = state.messages.filter((item) => item.conversationId === conversation?.id)

  if (listing?.status !== 'approved' || !isValidOfferPrice(price, listing.price)) return state
  if (!canSendOffer(messages, senderId)) return state

  const sentState = sendMessage(state, newMessage, { price, status: 'pending' })
  const sentConversation = findConversation(sentState, listingId, buyerId)
  if (!sentConversation) return state

  const nextState = {
    ...sentState,
    messages: sentState.messages.map((item) =>
      item.conversationId === sentConversation.id && canAnswerOffer(item, senderId)
        ? setOfferStatus(item, 'countered')
        : item,
    ),
  }

  return notifyOffer(nextState, 'offerReceived', sentConversation, senderId, price, date)
}

export function answerOffer(
  state: AppData,
  messageId: number,
  userId: number,
  status: 'accepted' | 'rejected',
  date: string,
): AppData {
  const message = state.messages.find((item) => item.id === messageId)
  const conversation = state.conversations.find((item) => item.id === message?.conversationId)
  const listing = state.listings.find((item) => item.id === conversation?.listingId)

  if (!message?.offer || !conversation || listing?.status !== 'approved') return state

  const isConfirm = canConfirmOffer(message, userId)
  if (!isConfirm && !canAnswerOffer(message, userId)) return state

  const isSeller = userId === conversation.sellerId
  const newStatus = status === 'accepted' && isSeller ? 'sellerAccepted' : status

  const nextState = {
    ...state,
    messages: state.messages.map((item) => (item.id === messageId ? setOfferStatus(item, newStatus) : item)),
  }

  let type: NotificationType = 'offerRejected'
  if (status === 'accepted') {
    type = isConfirm ? 'offerConfirmed' : 'offerAccepted'
  }

  return notifyOffer(nextState, type, conversation, userId, message.offer.price, date)
}

export function markConversationRead(state: AppData, conversationId: number, userId: number): AppData {
  return {
    ...state,
    messages: state.messages.map((item) =>
      item.conversationId === conversationId && item.senderId !== userId ? { ...item, isRead: true } : item,
    ),
  }
}