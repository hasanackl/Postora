import type { Order, OrderRole, OrderStatus } from '../types/order'

export function canCancelOrder(order: Order) {
  return order.status === 'pending'
}

export function canSeeDelivery(order: Order, role: OrderRole) {
  return role === 'buyer' || order.status === 'approved'
}

const ORDER_STATUSES: OrderStatus[] = ['pending', 'approved', 'cancelled']

export function isOrderStatus(value: string | null): value is OrderStatus {
  return ORDER_STATUSES.some((status) => status === value)
}

export function canApproveOrder(order: Order) {
  return order.status === 'pending'
}
