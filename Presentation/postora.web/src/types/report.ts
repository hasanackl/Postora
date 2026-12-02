import type { StatusCount } from './dashboard'
import type { OrderStatus } from './order'

export type ChartItem = {
  label: string
  value: number
}

export type CategoryCount = {
  id: number
  nameTr: string
  nameEn: string
  count: number
}

export type CityCount = {
  id: number
  name: string
  count: number
}

export type OrderStatusCount = {
  status: OrderStatus
  count: number
}

export type AdminReport = {
  totals: {
    listings: number
    users: number
    orders: number
    favorites: number
  }
  categories: CategoryCount[]
  cities: CityCount[]
  listingStatuses: StatusCount[]
  orderStatuses: OrderStatusCount[]
}