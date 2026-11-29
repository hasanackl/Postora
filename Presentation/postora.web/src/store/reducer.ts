import type { AppData } from '../types/appData'
import type { AppAction } from './actions'
import type { Listing } from '../types/listing'

export function appReducer(state: AppData, action: AppAction): AppData {
  switch (action.type) {
    case 'user/registered':
      return { ...state, users: [...state.users, action.user] }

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