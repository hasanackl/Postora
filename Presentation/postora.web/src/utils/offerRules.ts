import type { Message } from '../types/conversation'

export function getMinOfferPrice(listingPrice: number) {
  return Math.ceil(listingPrice / 2)
}

export function isValidOfferPrice(price: number, listingPrice: number) {
  return Number.isInteger(price) && price >= getMinOfferPrice(listingPrice) && price < listingPrice
}

export function canSendOffer(messages: Message[], userId: number) {
  const hasAcceptedOffer = messages.some((message) => message.offer?.status === 'accepted')
  const isWaitingForAnswer = messages.some(
    (message) => message.offer?.status === 'pending' && message.senderId === userId,
  )

  return !hasAcceptedOffer && !isWaitingForAnswer
}

export function canAnswerOffer(message: Message, userId: number) {
  return message.offer?.status === 'pending' && message.senderId !== userId
}
