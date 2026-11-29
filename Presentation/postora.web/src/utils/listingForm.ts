import type { ListingFormValues } from '../schemas/listingSchemas'

export const EMPTY_LISTING_FORM: ListingFormValues = {
  title: '',
  categoryId: '',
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
    description: values.description.trim(),
    price: Number(values.price),
    cityId: Number(values.cityId),
    districtId: Number(values.districtId),
    photos: values.photos.map((photo) => photo.url.trim()),
  }
}
