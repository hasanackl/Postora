import type { StoredUser } from '../types/user'
import type { Listing } from '../types/listing'

export type AppAction =
  | { type: 'user/registered'; user: StoredUser }
  | { type: 'favorite/added'; userId: number; listingId: number }
  | { type: 'favorite/removed'; userId: number; listingId: number }
  | { type: 'listing/created'; listing: Listing }
