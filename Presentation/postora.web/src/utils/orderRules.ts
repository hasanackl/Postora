import type { Order, OrderRole } from '../types/order'

export function canCancelOrder(order: Order) {
  return order.status === 'pending'
}

export function canSeeDelivery(order: Order, role: OrderRole) {
  return role === 'buyer' || order.status === 'approved'
}
