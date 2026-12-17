import type { Review } from './review'

export type DeliveryMethod = 'shipping' | 'pickup'

export type OrderDelivery = {
  method: DeliveryMethod
  fullName: string
  phone: string
  cityId: number | null
  districtId: number | null
  address: string
  note: string
}

export type OrderStatus = 'pending' | 'approved' | 'cancelled'

export type Order = {
  id: number
  listingId: number
  buyerId: number
  sellerId: number
  price: number
  status: OrderStatus
  delivery: OrderDelivery
  createdDate: string
  updatedDate: string
  cancelReason?: string
}

export type OrderRole = 'buyer' | 'seller'

export type OrderView = Order & {
  listingTitle: string
  listingPhoto: string | null
  categoryIcon: string
  otherPartyName: string
  deliveryLocation: string
  review?: Review
}

export type OrderFilter = OrderStatus | 'all'

export type AdminOrderView = Omit<OrderView, 'otherPartyName'> & {
  buyerName: string
  sellerName: string
}
