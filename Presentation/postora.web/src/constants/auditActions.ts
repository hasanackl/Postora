import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import {
  faBagShopping,
  faBan,
  faBoxArchive,
  faCircleCheck,
  faCircleXmark,
  faFileCirclePlus,
  faHandshake,
  faPaperPlane,
  faPenToSquare,
  faTrashCan,
  faUserCheck,
  faUserPlus,
  faUserSlash,
} from '@fortawesome/free-solid-svg-icons'
import type { AuditAction } from '../types/auditLog'

const positive = 'bg-mint text-primary'
const negative = 'bg-accent/10 text-accent'
const neutral = 'bg-sand text-[#8a2e08]'
const passive = 'bg-page text-muted'

export const AUDIT_ACTION_STYLES: Record<AuditAction, { icon: IconDefinition; className: string }> = {
  listingCreated: { icon: faFileCirclePlus, className: neutral },
  listingSubmitted: { icon: faPaperPlane, className: neutral },
  listingUpdated: { icon: faPenToSquare, className: neutral },
  listingApproved: { icon: faCircleCheck, className: positive },
  listingRejected: { icon: faCircleXmark, className: negative },
  listingArchived: { icon: faBoxArchive, className: passive },
  listingDeleted: { icon: faTrashCan, className: negative },
  userRegistered: { icon: faUserPlus, className: neutral },
  userActivated: { icon: faUserCheck, className: positive },
  userDeactivated: { icon: faUserSlash, className: negative },
  orderCreated: { icon: faBagShopping, className: neutral },
  orderApproved: { icon: faHandshake, className: positive },
  orderCancelled: { icon: faBan, className: negative },
}
