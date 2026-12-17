import type { AppData } from '../types/appData'
import type { Listing, ListingDetail, ListingView, ModerationListing, ModerationFilter } from '../types/listing'
import type { StoredUser, User, AdminUserView, UserFilters } from '../types/user'
import type { StatusCount, UserDashboard, AdminDashboard } from '../types/dashboard'
import { LISTING_STATUSES } from '../constants/listingStatus'
import type { Order, OrderRole, OrderView, OrderFilter, OrderStatus, AdminOrderView } from '../types/order'
import type { NotificationView } from '../types/notification'
import { canEditListing } from '../utils/listingStatus'
import type { AdminReport } from '../types/report'
import type { AuditLog, AuditLogView, AuditSort, AuditTargetFilter } from '../types/auditLog'
import { selectReviewSummary } from './reviewSelectors'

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

function isPublished(data: AppData, listing: Listing) {
  const owner = data.users.find((user) => user.id === listing.ownerId)
  return isApproved(listing) && owner?.isActive === true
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
    allowsOrder: category?.allowsOrder ?? false,
    districtName: district?.name ?? '',
  }
}

export function selectApprovedListings(data: AppData): ListingView[] {
  return data.listings
    .filter((listing) => isPublished(data, listing))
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

export function selectTopCities(data: AppData, count: number) {
  const listings = data.listings.filter((listing) => isPublished(data, listing))

  return data.cities
    .map((city) => ({
      id: city.id,
      name: city.name,
      count: listings.filter((listing) => listing.cityId === city.id).length,
    }))
    .filter((city) => city.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, count)
}

export function selectListingsByIds(data: AppData, ids: number[]): ListingView[] {
  return data.listings
    .filter((listing) => ids.includes(listing.id) && isPublished(data, listing))
    .map((listing) => toListingView(data, listing))
}

export function selectSimilarListings(data: AppData, listing: Listing, count: number): ListingView[] {
  return selectApprovedListings(data)
    .filter((item) => item.categoryId === listing.categoryId && item.id !== listing.id)
    .slice(0, count)
}

export function selectListingDetail(data: AppData, id: number, viewerId: number | null): ListingDetail | null {
  const listing = data.listings.find(
    (item) => item.id === id && (isPublished(data, item) || item.ownerId === viewerId),
  )

  if (!listing) return null

  const owner = data.users.find((user) => user.id === listing.ownerId)
  const ownerListingCount = data.listings.filter(
    (item) => item.ownerId === listing.ownerId && isApproved(item),
  ).length

  return {
    ...toListingView(data, listing),
    sellerName: owner?.fullName ?? '',
    sellerPhone: owner?.phone ?? '',
    sellerMemberSince: owner ? new Date(owner.createdDate).getFullYear() : 0,
    sellerListingCount: ownerListingCount,
    sellerReviews: selectReviewSummary(data, listing.ownerId),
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
    unreadNotificationCount: selectUnreadNotificationCount(data, userId),
  }
}

function getOrderListingInfo(
  data: AppData,
  order: Order,
): Pick<OrderView, 'listingTitle' | 'listingPhoto' | 'categoryIcon' | 'deliveryLocation'> {
  const listing = data.listings.find((item) => item.id === order.listingId)
  const category = data.categories.find((item) => item.id === listing?.categoryId)
  const deliveryCity = data.cities.find((item) => item.id === order.delivery.cityId)
  const deliveryDistrict = data.districts.find((item) => item.id === order.delivery.districtId)

  return {
    listingTitle: listing?.title ?? '',
    listingPhoto: listing?.photos[0] ?? null,
    categoryIcon: category?.icon ?? '',
    deliveryLocation: deliveryCity && deliveryDistrict ? `${deliveryDistrict.name}, ${deliveryCity.name}` : '',
  }
}

export function selectOrders(data: AppData, userId: number, role: OrderRole): OrderView[] {
  return data.orders
    .filter((order) => (role === 'buyer' ? order.buyerId : order.sellerId) === userId)
    .sort((a, b) => b.createdDate.localeCompare(a.createdDate))
    .map((order) => {
      const otherPartyId = role === 'buyer' ? order.sellerId : order.buyerId
      const otherParty = data.users.find((user) => user.id === otherPartyId)

      return {
        ...order,
        ...getOrderListingInfo(data, order),
        otherPartyName: otherParty?.fullName ?? '',
        review: data.reviews.find((item) => item.orderId === order.id),
      }
    })
}

export function selectPendingOrder(data: AppData, listingId: number, buyerId: number): Order | undefined {
  return data.orders.find(
    (order) => order.listingId === listingId && order.buyerId === buyerId && order.status === 'pending',
  )
}

export function selectUnreadNotificationCount(data: AppData, userId: number): number {
  return data.notifications.filter((item) => item.userId === userId && !item.isRead).length
}

export function selectNotifications(data: AppData, userId: number): NotificationView[] {
  return data.notifications
    .filter((item) => item.userId === userId)
    .sort((a, b) => b.createdDate.localeCompare(a.createdDate))
    .map((notification) => {
      const listing = data.listings.find((item) => item.id === notification.listingId)
      const order = data.orders.find((item) => item.id === notification.orderId)

      let link: string

      if (notification.type === 'listingApproved') {
        link = `/listings/${notification.listingId}`
      } else if (notification.type === 'listingRejected') {
        link = listing && canEditListing(listing) ? `/my-listings/${listing.id}/edit` : '/my-listings'
      } else if (notification.type === 'reviewReceived') {
        link = `/sellers/${userId}`
      } else if (notification.buyerId) {
        link = `/messages/${notification.listingId}/${notification.buyerId}`
      } else {
        link = order && order.sellerId === userId ? '/orders?tab=sales' : '/orders'
      }

      return {
        ...notification,
        listingTitle: listing?.title ?? '',
        link,
      }
    })
}

export function toModerationListing(data: AppData, listing: Listing): ModerationListing {
  const owner = data.users.find((user) => user.id === listing.ownerId)

  return {
    ...toListingView(data, listing),
    ownerName: owner?.fullName ?? '',
  }
}

export function selectAdminDashboard(data: AppData, pendingPreviewCount: number): AdminDashboard {
  const pendingListings = data.listings.filter((listing) => listing.status === 'pending')

  return {
    pendingListingCount: pendingListings.length,
    approvedListingCount: data.listings.filter(isApproved).length,
    activeUserCount: data.users.filter((user) => user.role === 'user' && user.isActive).length,
    pendingOrderCount: data.orders.filter((order) => order.status === 'pending').length,
    statusCounts: countListingsByStatus(data.listings),
    pendingListings: pendingListings
      .sort((a, b) => a.updatedDate.localeCompare(b.updatedDate))
      .slice(0, pendingPreviewCount)
      .map((listing) => toModerationListing(data, listing)),
  }
}

export function selectModerationListings(data: AppData, filter: ModerationFilter): ModerationListing[] {
  const listings =
    filter === 'all' ? [...data.listings] : data.listings.filter((listing) => listing.status === filter)
  const oldestFirst = filter === 'pending'

  return listings
    .sort((a, b) =>
      oldestFirst ? a.updatedDate.localeCompare(b.updatedDate) : b.updatedDate.localeCompare(a.updatedDate),
    )
    .map((listing) => toModerationListing(data, listing))
}

export function selectAdminUsers(data: AppData, filters: UserFilters): AdminUserView[] {
  const query = filters.query.trim().toLocaleLowerCase('tr')

  return data.users
    .filter((user) => {
      if (filters.role !== 'all' && user.role !== filters.role) return false
      if (filters.status === 'active' && !user.isActive) return false
      if (filters.status === 'inactive' && user.isActive) return false

      if (query) {
        const searchable = [user.fullName, user.email, user.phone].join(' ').toLocaleLowerCase('tr')
        if (!searchable.includes(query)) return false
      }

      return true
    })
    .sort((a, b) => b.createdDate.localeCompare(a.createdDate))
    .map((user) => ({
      ...toPublicUser(user),
      cityName: data.cities.find((city) => city.id === user.cityId)?.name ?? '',
      listingCount: data.listings.filter((listing) => listing.ownerId === user.id).length,
    }))
}

export function selectAdminOrders(data: AppData, filter: OrderFilter): AdminOrderView[] {
  const orders = filter === 'all' ? [...data.orders] : data.orders.filter((order) => order.status === filter)
  const oldestFirst = filter === 'pending'

  return orders
    .sort((a, b) =>
      oldestFirst ? a.createdDate.localeCompare(b.createdDate) : b.createdDate.localeCompare(a.createdDate),
    )
    .map((order) => ({
      ...order,
      ...getOrderListingInfo(data, order),
      buyerName: data.users.find((user) => user.id === order.buyerId)?.fullName ?? '',
      sellerName: data.users.find((user) => user.id === order.sellerId)?.fullName ?? '',
    }))
}

const ORDER_STATUS_ORDER: OrderStatus[] = ['pending', 'approved', 'cancelled']
const TOP_CITY_COUNT = 8

export function selectAdminReport(data: AppData): AdminReport {
  const approved = data.listings.filter(isApproved)

  const countByCategory = approved.reduce<Record<number, number>>((counts, listing) => {
    counts[listing.categoryId] = (counts[listing.categoryId] ?? 0) + 1
    return counts
  }, {})

  const countByCity = approved.reduce<Record<number, number>>((counts, listing) => {
    counts[listing.cityId] = (counts[listing.cityId] ?? 0) + 1
    return counts
  }, {})

  return {
    totals: {
      listings: data.listings.length,
      users: data.users.length,
      orders: data.orders.length,
      favorites: data.favorites.length,
    },
    categories: data.categories
      .map((category) => ({
        id: category.id,
        nameTr: category.nameTr,
        nameEn: category.nameEn,
        count: countByCategory[category.id] ?? 0,
      }))
      .sort((a, b) => b.count - a.count),
    cities: data.cities
      .filter((city) => countByCity[city.id])
      .map((city) => ({ id: city.id, name: city.name, count: countByCity[city.id] }))
      .sort((a, b) => b.count - a.count)
      .slice(0, TOP_CITY_COUNT),
    listingStatuses: countListingsByStatus(data.listings),
    orderStatuses: ORDER_STATUS_ORDER.map((status) => ({
      status,
      count: data.orders.filter((order) => order.status === status).length,
    })),
  }
}

function getAuditTarget(data: AppData, log: AuditLog): Pick<AuditLogView, 'targetName' | 'targetLink'> {
  if (log.targetType === 'listing') {
    const listing = data.listings.find((item) => item.id === log.targetId)
    if (!listing) return { targetName: null, targetLink: null }

    return {
      targetName: listing.title,
      targetLink: isApproved(listing) ? `/listings/${listing.id}` : `/admin/listings?status=${listing.status}`,
    }
  }

  if (log.targetType === 'user') {
    const user = data.users.find((item) => item.id === log.targetId)
    if (!user) return { targetName: null, targetLink: null }

    return { targetName: user.fullName, targetLink: `/admin/users?q=${encodeURIComponent(user.email)}` }
  }

  const order = data.orders.find((item) => item.id === log.targetId)
  if (!order) return { targetName: null, targetLink: null }

  const listing = data.listings.find((item) => item.id === order.listingId)
  return { targetName: listing?.title ?? '', targetLink: `/admin/orders?status=${order.status}` }
}

export function selectAuditLogs(data: AppData, target: AuditTargetFilter, sort: AuditSort): AuditLogView[] {
  const logs = target === 'all' ? [...data.auditLogs] : data.auditLogs.filter((log) => log.targetType === target)

  return logs
    .sort((a, b) =>
      sort === 'newest' ? b.createdDate.localeCompare(a.createdDate) : a.createdDate.localeCompare(b.createdDate),
    )
    .map((log) => ({
      ...log,
      actorName: data.users.find((user) => user.id === log.actorId)?.fullName ?? '',
      ...getAuditTarget(data, log),
    }))
}