import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { faHandshake, faTruck } from '@fortawesome/free-solid-svg-icons'
import type { DeliveryMethod } from '../types/order'

export const DELIVERY_METHODS: DeliveryMethod[] = ['shipping', 'pickup']

export const DELIVERY_ICONS: Record<DeliveryMethod, IconDefinition> = {
  shipping: faTruck,
  pickup: faHandshake,
}
