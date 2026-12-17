import type { StoredUser, ProfileInput } from '../types/user'
import type { Listing } from '../types/listing'
import type { OrderDelivery } from '../types/order'
import type { NewMessage } from '../types/conversation'
import type { AttendanceResult, Availability } from '../types/appointment'

export type AppAction =
  | { type: 'user/registered'; user: StoredUser }
  | { type: 'user/profileUpdated'; userId: number; changes: ProfileInput }
  | { type: 'user/passwordChanged'; userId: number; password: string }
  | { type: 'favorite/added'; userId: number; listingId: number }
  | { type: 'favorite/removed'; userId: number; listingId: number }
  | { type: 'listing/created'; listing: Listing }
  | { type: 'listing/archived'; listingId: number; date: string }
  | { type: 'listing/deleted'; listingId: number }
  | { type: 'listing/updated'; listing: Listing }
  | { type: 'order/placed'; listingId: number; buyerId: number; delivery: OrderDelivery; date: string }
  | { type: 'order/cancelled'; orderId: number; date: string }
  | { type: 'notification/read'; notificationId: number }
  | { type: 'notification/allRead'; userId: number }
  | { type: 'listing/approved'; listingId: number; adminId: number; date: string }
  | { type: 'listing/rejected'; listingId: number; adminId: number; reason: string; date: string }
  | { type: 'user/statusChanged'; userId: number; adminId: number; isActive: boolean; date: string }
  | { type: 'order/approved'; orderId: number; adminId: number; date: string }
  | { type: 'order/cancelledByAdmin'; orderId: number; adminId: number; reason: string; date: string }
  | { type: 'category/orderToggled'; categoryId: number; allowsOrder: boolean }
  | { type: 'message/sent'; message: NewMessage }
  | { type: 'offer/sent'; message: NewMessage; price: number }
  | { type: 'offer/answered'; messageId: number; userId: number; status: 'accepted' | 'rejected'; date: string }
  | { type: 'conversation/read'; conversationId: number; userId: number }
  | { type: 'data/reset' }
  | { type: 'appointment/availabilitySet'; conversationId: number; userId: number; availability: Availability; date: string }
  | { type: 'appointment/booked'; conversationId: number; userId: number; appointmentDate: string; date: string }
  | { type: 'appointment/cancelled'; appointmentId: number; userId: number; date: string }
  | { type: 'appointment/reported'; appointmentId: number; userId: number; result: AttendanceResult; date: string }
  | { type: 'appointment/remindersSent'; date: string }
  | { type: 'review/added'; orderId: number; userId: number; rating: number; text: string; date: string }
