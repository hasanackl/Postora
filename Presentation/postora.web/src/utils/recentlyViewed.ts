import { readStorage, writeStorage, removeStorage } from '../lib/storage'
import { STORAGE_KEYS } from '../constants/storageKeys'

const MAX_RECENT = 8

export function getRecentlyViewedIds(): number[] {
  return readStorage<number[]>(STORAGE_KEYS.recentlyViewed, [])
}

export function addRecentlyViewed(listingId: number) {
  const ids = getRecentlyViewedIds().filter((id) => id !== listingId)
  writeStorage(STORAGE_KEYS.recentlyViewed, [listingId, ...ids].slice(0, MAX_RECENT))
}

export function clearRecentlyViewed() {
  removeStorage(STORAGE_KEYS.recentlyViewed)
}
