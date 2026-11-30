import type { AppData } from '../types/appData'
import type { Listing, ListingDetail, ListingView } from '../types/listing'
import type { StoredUser, User } from '../types/user'
import type { StatusCount, UserDashboard } from '../types/dashboard'
import { LISTING_STATUSES } from '../constants/listingStatus'

export function toPublicUser(user: StoredUser): User {
  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    phone: user.phone,
    cityId: user.cityId,
    role: user.role,
    isActive: user.isActive,
    createdDate: user.createdDate,
  }
}

function isApproved(listing: Listing) {
  return listing.status === 'approved'
}

function byNewest(a: Listing, b: Listing) {
  return b.createdDate.localeCompare(a.createdDate)
}

export function toListingView(data: AppData, listing: Listing): ListingView {
  const category = data.categories.find((item) => item.id === listing.categoryId)
  const subcategory = data.subcategories.find((item) => item.id === listing.subcategoryId)
  const city = data.cities.find((item) => item.id === listing.cityId)
  const district = data.districts.find((item) => item.id === listing.districtId)

  return {
    ...listing,
    categoryNameTr: category?.nameTr ?? '',
    categoryNameEn: category?.nameEn ?? '',
    categorySlug: category?.slug ?? '',
    categoryIcon: category?.icon ?? '',
    subcategoryNameTr: subcategory?.nameTr ?? '',
    subcategoryNameEn: subcategory?.nameEn ?? '',
    subcategorySlug: subcategory?.slug ?? '',
    cityName: city?.name ?? '',
    districtName: district?.name ?? '',
  }
}

export function selectApprovedListings(data: AppData): ListingView[] {
  return data.listings
    .filter(isApproved)
    .sort(byNewest)
    .map((listing) => toListingView(data, listing))
}

export function selectFeaturedListings(data: AppData, count: number): ListingView[] {
  function favoriteCount(listingId: number) {
    return data.favorites.filter((favorite) => favorite.listingId === listingId).length
  }

  return selectApprovedListings(data)
    .sort((a, b) => favoriteCount(b.id) - favoriteCount(a.id))
    .slice(0, count)
}

export function selectListingsByIds(data: AppData, ids: number[]): ListingView[] {
  return data.listings
    .filter((listing) => ids.includes(listing.id) && isApproved(listing))
    .map((listing) => toListingView(data, listing))
}

export function selectSimilarListings(data: AppData, listing: Listing, count: number): ListingView[] {
  return selectApprovedListings(data)
    .filter((item) => item.categoryId === listing.categoryId && item.id !== listing.id)
    .slice(0, count)
}

export function selectListingDetail(data: AppData, id: number, viewerId: number | null): ListingDetail | null {
  const listing = data.listings.find(
    (item) => item.id === id && (isApproved(item) || item.ownerId === viewerId),
  )

  if (!listing) return null

  const owner = data.users.find((user) => user.id === listing.ownerId)
  const ownerListingCount = data.listings.filter(
    (item) => item.ownerId === listing.ownerId && isApproved(item),
  ).length

  return {
    ...toListingView(data, listing),
    sellerName: owner?.fullName ?? '',
    sellerMemberSince: owner ? new Date(owner.createdDate).getFullYear() : 0,
    sellerListingCount: ownerListingCount,
  }
}

export function countListingsByStatus(listings: Listing[]): StatusCount[] {
  return LISTING_STATUSES.map((status) => ({
    status,
    count: listings.filter((listing) => listing.status === status).length,
  }))
}

export function selectMyListings(data: AppData, ownerId: number): ListingView[] {
  return data.listings
    .filter((listing) => listing.ownerId === ownerId)
    .sort((a, b) => b.updatedDate.localeCompare(a.updatedDate))
    .map((listing) => toListingView(data, listing))
}

export function selectUserDashboard(data: AppData, userId: number): UserDashboard {
  const myListings = data.listings.filter((listing) => listing.ownerId === userId)
  const statusCounts = countListingsByStatus(myListings)

  return {
    listingCount: myListings.length,
    statusCounts,
    favoriteCount: data.favorites.filter((item) => item.userId === userId).length,
    orderCount: data.orders.filter((order) => order.buyerId === userId).length,
    unreadNotificationCount: data.notifications.filter(
      (item) => item.userId === userId && !item.isRead,
    ).length,
  }
}