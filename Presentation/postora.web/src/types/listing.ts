export type ListingStatus = 'draft' | 'pending' | 'approved' | 'rejected' | 'archived'

export type Listing = {
  id: number
  title: string
  description: string
  price: number
  categoryId: number
  subcategoryId: number
  cityId: number
  districtId: number
  ownerId: number
  photos: string[]
  status: ListingStatus
  rejectReason?: string
  createdDate: string
  updatedDate: string
}

export type ListingView = Listing & {
  categoryNameTr: string
  categoryNameEn: string
  categorySlug: string
  categoryIcon: string
  subcategoryNameTr: string
  subcategoryNameEn: string
  subcategorySlug: string
  cityName: string
  districtName: string
}

export type ListingDetail = ListingView & {
  sellerName: string
  sellerMemberSince: number
  sellerListingCount: number
}
