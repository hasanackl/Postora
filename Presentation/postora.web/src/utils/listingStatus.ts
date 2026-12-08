import { LISTING_STATUSES } from '../constants/listingStatus'
import type { Listing, ListingStatus } from '../types/listing'

export function isListingStatus(value: string | null): value is ListingStatus {
  return LISTING_STATUSES.some((status) => status === value)
}

export function canEditListing(listing: Listing) {
  return listing.status === 'draft' || listing.status === 'rejected'
}

export function canArchiveListing(listing: Listing) {
  return listing.status === 'approved'
}

export function canDeleteListing(listing: Listing) {
  return listing.status !== 'approved' && listing.status !== 'sold'
}

export function canApproveListing(listing: Listing) {
  return listing.status === 'pending'
}

export function canRejectListing(listing: Listing) {
  return listing.status === 'pending' || listing.status === 'approved'
}
