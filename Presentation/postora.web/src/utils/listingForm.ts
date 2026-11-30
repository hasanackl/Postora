import type { ListingFormValues } from '../schemas/listingSchemas'
import type { Listing } from '../types/listing'

export type ListingSaveStatus = 'draft' | 'pending'

export const EMPTY_LISTING_FORM: ListingFormValues = {
  title: '',
  categoryId: '',
  subcategoryId: '',
  description: '',
  price: '',
  cityId: '',
  districtId: '',
  photos: [],
}

export function toListingFields(values: ListingFormValues) {
  return {
    title: values.title.trim(),
    categoryId: Number(values.categoryId),
    subcategoryId: Number(values.subcategoryId),
    description: values.description.trim(),
    price: Number(values.price),
    cityId: Number(values.cityId),
    districtId: Number(values.districtId),
    photos: values.photos.map((photo) => photo.url.trim()),
  }
}

export function toFormValues(listing: Listing): ListingFormValues {
  return {
    title: listing.title,
    categoryId: String(listing.categoryId),
    subcategoryId: String(listing.subcategoryId),
    description: listing.description,
    price: String(listing.price),
    cityId: String(listing.cityId),
    districtId: String(listing.districtId),
    photos: listing.photos.map((url) => ({ url })),
  }
}