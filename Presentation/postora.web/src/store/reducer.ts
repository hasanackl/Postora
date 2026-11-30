import type { AppData } from '../types/appData'
import type { AppAction } from './actions'
import type { Listing } from '../types/listing'
import type { Order } from '../types/order'
import type { AppNotification } from '../types/notification'
import { nextId } from '../utils/nextId'

export function appReducer(state: AppData, action: AppAction): AppData {
  switch (action.type) {
    case 'user/registered':
      return { ...state, users: [...state.users, action.user] }

    case 'user/profileUpdated':
      return {
        ...state,
        users: state.users.map((item) =>
          item.id === action.userId ? { ...item, ...action.changes } : item,
        ),
      }

    case 'user/passwordChanged':
      return {
        ...state,
        users: state.users.map((item) =>
          item.id === action.userId ? { ...item, password: action.password } : item,
        ),
      }

    case 'listing/created':
      return { ...state, listings: [...state.listings, action.listing] }

    case 'listing/updated':
      return {
        ...state,
        listings: state.listings.map((listing) =>
          listing.id === action.listing.id ? action.listing : listing,
        ),
      }

    case 'listing/archived':
      return {
        ...state,
        listings: state.listings.map((listing): Listing =>
          listing.id === action.listingId
            ? { ...listing, status: 'archived', updatedDate: action.date }
            : listing,
        ),
      }

    case 'listing/deleted':
      return {
        ...state,
        listings: state.listings.filter((listing) => listing.id !== action.listingId),
        favorites: state.favorites.filter((item) => item.listingId !== action.listingId),
        notifications: state.notifications.filter((item) => item.listingId !== action.listingId),
      }

        case 'order/placed': {
      const listing = state.listings.find((item) => item.id === action.listingId)
      if (!listing) return state

      const order: Order = {
        id: nextId(state.orders),
        listingId: listing.id,
        buyerId: action.buyerId,
        sellerId: listing.ownerId,
        delivery: action.delivery,
        price: listing.price,
        status: 'pending',
        createdDate: action.date,
        updatedDate: action.date,
      }

      const notification: AppNotification = {
        id: nextId(state.notifications),
        userId: listing.ownerId,
        type: 'orderReceived',
        listingId: listing.id,
        orderId: order.id,
        isRead: false,
        createdDate: action.date,
      }

      return {
        ...state,
        orders: [...state.orders, order],
        notifications: [...state.notifications, notification],
      }
    }

    case 'order/cancelled': {
      const order = state.orders.find((item) => item.id === action.orderId)
      if (!order || order.status !== 'pending') return state

      const notification: AppNotification = {
        id: nextId(state.notifications),
        userId: order.sellerId,
        type: 'orderCancelled',
        listingId: order.listingId,
        orderId: order.id,
        isRead: false,
        createdDate: action.date,
      }

      return {
        ...state,
        orders: state.orders.map((item): Order =>
          item.id === order.id ? { ...item, status: 'cancelled', updatedDate: action.date } : item,
        ),
        notifications: [...state.notifications, notification],
      }
    }

    case 'notification/read':
      return {
        ...state,
        notifications: state.notifications.map((item) =>
          item.id === action.notificationId ? { ...item, isRead: true } : item,
        ),
      }

    case 'notification/allRead':
      return {
        ...state,
        notifications: state.notifications.map((item) =>
          item.userId === action.userId ? { ...item, isRead: true } : item,
        ),
      }

    case 'favorite/added': {
      const exists = state.favorites.some(
        (item) => item.userId === action.userId && item.listingId === action.listingId,
      )
      if (exists) return state

      return {
        ...state,
        favorites: [...state.favorites, { userId: action.userId, listingId: action.listingId }],
      }
    }

    case 'favorite/removed':
      return {
        ...state,
        favorites: state.favorites.filter(
          (item) => !(item.userId === action.userId && item.listingId === action.listingId),
        ),
      }

    default:
      return state
  }
}