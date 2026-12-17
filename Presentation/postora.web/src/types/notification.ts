export type NotificationType =
  | 'listingApproved'
  | 'listingRejected'
  | 'orderReceived'
  | 'orderApproved'
  | 'orderCancelled'
  | 'offerReceived'
  | 'offerAccepted'
  | 'offerConfirmed'
  | 'offerRejected'
  | 'availabilitySet'
  | 'appointmentBooked'
  | 'appointmentCancelled'
  | 'appointmentReminder'
  | 'appointmentNoShow'
  | 'appointmentLate'
  | 'reviewReceived'

export type AppNotification = {
  id: number
  userId: number
  type: NotificationType
  listingId: number
  orderId?: number
  buyerId?: number
  appointmentDate?: string
  note?: string
  isRead: boolean
  createdDate: string
}

export type NotificationView = AppNotification & {
  listingTitle: string
  link: string
}
