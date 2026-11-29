import type { StoredUser } from '../types/user'
import type { Listing } from '../types/listing'

export type AppAction =
  | { type: 'user/registered'; user: StoredUser }
  | { type: 'favorite/added'; userId: number; listingId: number }
  | { type: 'favorite/removed'; userId: number; listingId: number }
  | { type: 'listing/created'; listing: Listing }
  | { type: 'listing/archived'; listingId: number; date: string }
  | { type: 'listing/deleted'; listingId: number }
  | { type: 'listing/updated'; listing: Listing }
