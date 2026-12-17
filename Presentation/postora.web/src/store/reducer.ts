import type { AppData } from '../types/appData'
import type { AppAction } from './actions'
import type { Listing } from '../types/listing'
import type { Order } from '../types/order'
import type { AppNotification } from '../types/notification'
import { nextId } from '../utils/nextId'
import type { AuditLog } from '../types/auditLog'
import { canApproveListing, canRejectListing } from '../utils/listingStatus'
import { canChangeUserStatus } from '../utils/userRules'
import { canApproveOrder, canCancelOrder } from '../utils/orderRules'
import { seedData } from '../data/seed'
import { answerOffer, markConversationRead, sendMessage, sendOffer, getOrderPrice } from './conversations'
import { bookAppointment, cancelAppointment, reportAttendance, sendReminders, setAvailability } from './appointments'
import { addReview } from './reviews'

function addNotification(
  notifications: AppNotification[],
  notification: Omit<AppNotification, 'id'>,
): AppNotification[] {
  return [...notifications, { id: nextId(notifications), ...notification }]
}

function addAuditLog(state: AppData, log: Omit<AuditLog, 'id'>): AuditLog[] {
  return [...state.auditLogs, { id: nextId(state.auditLogs), ...log }]
}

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

    case 'user/statusChanged': {
      const target = state.users.find((item) => item.id === action.userId)
      if (!target || !canChangeUserStatus(target) || target.isActive === action.isActive) return state

      return {
        ...state,
        users: state.users.map((item) =>
          item.id === target.id ? { ...item, isActive: action.isActive } : item,
        ),
        auditLogs: addAuditLog(state, {
          actorId: action.adminId,
          action: action.isActive ? 'userActivated' : 'userDeactivated',
          targetType: 'user',
          targetId: target.id,
          createdDate: action.date,
        }),
      }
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
      if (listing?.status !== 'approved') return state

      const order: Order = {
        id: nextId(state.orders),
        listingId: listing.id,
        buyerId: action.buyerId,
        sellerId: listing.ownerId,
        delivery: action.delivery,
        price: getOrderPrice(state, listing, action.buyerId),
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

    case 'order/approved': {
      const order = state.orders.find((item) => item.id === action.orderId)
      if (!order || !canApproveOrder(order)) return state

      const notification: Omit<AppNotification, 'id' | 'userId'> = {
        type: 'orderApproved',
        listingId: order.listingId,
        orderId: order.id,
        isRead: false,
        createdDate: action.date,
      }
      const otherOrders = state.orders.filter(
        (item) => item.listingId === order.listingId && item.id !== order.id && item.status === 'pending',
      )

      let notifications = addNotification(
        addNotification(state.notifications, { ...notification, userId: order.buyerId }),
        { ...notification, userId: order.sellerId },
      )

      otherOrders.forEach((item) => {
        notifications = addNotification(notifications, {
          ...notification,
          type: 'orderCancelled',
          orderId: item.id,
          userId: item.buyerId,
        })
      })

      return {
        ...state,
        listings: state.listings.map((item): Listing =>
          item.id === order.listingId ? { ...item, status: 'sold', updatedDate: action.date } : item,
        ),
        orders: state.orders.map((item): Order => {
          if (item.id === order.id) return { ...item, status: 'approved', updatedDate: action.date }
          if (otherOrders.includes(item)) return { ...item, status: 'cancelled', updatedDate: action.date }
          return item
        }),
        notifications,
        auditLogs: addAuditLog(state, {
          actorId: action.adminId,
          action: 'orderApproved',
          targetType: 'order',
          targetId: order.id,
          createdDate: action.date,
        }),
      }
    }

    case 'order/cancelledByAdmin': {
      const order = state.orders.find((item) => item.id === action.orderId)
      if (!order || !canCancelOrder(order)) return state

      const notification: Omit<AppNotification, 'id' | 'userId'> = {
        type: 'orderCancelled',
        listingId: order.listingId,
        orderId: order.id,
        note: action.reason,
        isRead: false,
        createdDate: action.date,
      }

      return {
        ...state,
        orders: state.orders.map((item): Order =>
          item.id === order.id
            ? { ...item, status: 'cancelled', cancelReason: action.reason, updatedDate: action.date }
            : item,
        ),
        notifications: addNotification(
          addNotification(state.notifications, { ...notification, userId: order.buyerId }),
          { ...notification, userId: order.sellerId },
        ),
        auditLogs: addAuditLog(state, {
          actorId: action.adminId,
          action: 'orderCancelled',
          targetType: 'order',
          targetId: order.id,
          note: action.reason,
          createdDate: action.date,
        }),
      }
    }

    case 'listing/approved': {
      const listing = state.listings.find((item) => item.id === action.listingId)
      if (!listing || !canApproveListing(listing)) return state

      return {
        ...state,
        listings: state.listings.map((item): Listing =>
          item.id === listing.id
            ? { ...item, status: 'approved', rejectReason: undefined, updatedDate: action.date }
            : item,
        ),
        notifications: addNotification(state.notifications, {
          userId: listing.ownerId,
          type: 'listingApproved',
          listingId: listing.id,
          isRead: false,
          createdDate: action.date,
        }),
        auditLogs: addAuditLog(state, {
          actorId: action.adminId,
          action: 'listingApproved',
          targetType: 'listing',
          targetId: listing.id,
          createdDate: action.date,
        }),
      }
    }

    case 'listing/rejected': {
      const listing = state.listings.find((item) => item.id === action.listingId)
      if (!listing || !canRejectListing(listing)) return state

      return {
        ...state,
        listings: state.listings.map((item): Listing =>
          item.id === listing.id
            ? { ...item, status: 'rejected', rejectReason: action.reason, updatedDate: action.date }
            : item,
        ),
        notifications: addNotification(state.notifications, {
          userId: listing.ownerId,
          type: 'listingRejected',
          listingId: listing.id,
          note: action.reason,
          isRead: false,
          createdDate: action.date,
        }),
        auditLogs: addAuditLog(state, {
          actorId: action.adminId,
          action: 'listingRejected',
          targetType: 'listing',
          targetId: listing.id,
          note: action.reason,
          createdDate: action.date,
        }),
      }
    }

    case 'category/orderToggled':
      return {
        ...state,
        categories: state.categories.map((category) =>
          category.id === action.categoryId ? { ...category, allowsOrder: action.allowsOrder } : category,
        ),
      }

    case 'message/sent':
      return sendMessage(state, action.message)

    case 'offer/sent':
      return sendOffer(state, action.message, action.price)

    case 'offer/answered':
      return answerOffer(state, action.messageId, action.userId, action.status, action.date)
    
    case 'conversation/read':
      return markConversationRead(state, action.conversationId, action.userId)

    case 'data/reset':
      return structuredClone(seedData)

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

    case 'appointment/availabilitySet':
      return setAvailability(state, action.conversationId, action.userId, action.availability, action.date)

    case 'appointment/booked':
      return bookAppointment(state, action.conversationId, action.userId, action.appointmentDate, action.date)

    case 'appointment/cancelled':
      return cancelAppointment(state, action.appointmentId, action.userId, action.date)

    case 'appointment/reported':
      return reportAttendance(state, action.appointmentId, action.userId, action.result, action.date)

    case 'appointment/remindersSent':
      return sendReminders(state, action.date)

    case 'review/added':
      return addReview(state, action.orderId, action.userId, action.rating, action.text, action.date)

    default:
      return state
  }
}