import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import {
  faBagShopping,
  faBan,
  faCircleCheck,
  faCircleXmark,
  faHandshake,
  faTag,
} from '@fortawesome/free-solid-svg-icons'
import type { NotificationType } from '../types/notification'

export const NOTIFICATION_STYLES: Record<NotificationType, { icon: IconDefinition; className: string }> = {
  listingApproved: { icon: faCircleCheck, className: 'bg-mint text-primary' },
  listingRejected: { icon: faCircleXmark, className: 'bg-accent/10 text-accent' },
  orderReceived: { icon: faBagShopping, className: 'bg-sand text-[#8a2e08]' },
  orderApproved: { icon: faHandshake, className: 'bg-mint text-primary' },
  orderCancelled: { icon: faBan, className: 'bg-page text-muted' },
  offerReceived: { icon: faTag, className: 'bg-sand text-[#8a2e08]' },
  offerAccepted: { icon: faCircleCheck, className: 'bg-mint text-primary' },
  offerConfirmed: { icon: faHandshake, className: 'bg-mint text-primary' },
  offerRejected: { icon: faCircleXmark, className: 'bg-accent/10 text-accent' },
}
