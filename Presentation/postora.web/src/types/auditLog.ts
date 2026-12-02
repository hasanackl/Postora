export type AuditAction =
  | 'listingCreated'
  | 'listingSubmitted'
  | 'listingUpdated'
  | 'listingApproved'
  | 'listingRejected'
  | 'listingArchived'
  | 'listingDeleted'
  | 'userRegistered'
  | 'userActivated'
  | 'userDeactivated'
  | 'orderCreated'
  | 'orderApproved'
  | 'orderCancelled'

export type AuditTarget = 'listing' | 'user' | 'order'

export type AuditLog = {
  id: number
  actorId: number
  action: AuditAction
  targetType: AuditTarget
  targetId: number
  note?: string
  createdDate: string
}

export type AuditTargetFilter = AuditTarget | 'all'
export type AuditSort = 'newest' | 'oldest'

export type AuditLogView = AuditLog & {
  actorName: string
  targetName: string | null
  targetLink: string | null
}
