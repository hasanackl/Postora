import type { StoredUser } from './user'
import type { Category } from './category'
import type { City } from './city'
import type { Listing } from './listing'
import type { Favorite } from './favorite'
import type { Order } from './order'
import type { AppNotification } from './notification'
import type { AuditLog } from './auditLog'
import type { District } from './district'
import type { Subcategory } from './subcategory'
import type { Conversation, Message } from './conversation'
import type { Appointment } from './appointment'
import type { Review } from './review'

export type AppData = {
  users: StoredUser[]
  categories: Category[]
  subcategories: Subcategory[]
  cities: City[]
  districts: District[]
  listings: Listing[]
  favorites: Favorite[]
  orders: Order[]
  notifications: AppNotification[]
  auditLogs: AuditLog[]
  conversations: Conversation[]
  messages: Message[]
  appointments: Appointment[]
  reviews: Review[]
}
