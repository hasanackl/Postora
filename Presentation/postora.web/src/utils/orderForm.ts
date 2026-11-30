import type { OrderFormValues } from '../schemas/orderSchemas'
import type { OrderDelivery } from '../types/order'
import type { User } from '../types/user'
import { normalizePhone } from './normalize'

export function getOrderFormDefaults(user: User): OrderFormValues {
  return {
    method: 'shipping',
    fullName: user.fullName,
    phone: user.phone,
    cityId: String(user.cityId),
    districtId: '',
    address: '',
    note: '',
  }
}

export function toOrderDelivery(values: OrderFormValues): OrderDelivery {
  const isShipping = values.method === 'shipping'

  return {
    method: values.method,
    fullName: values.fullName.trim(),
    phone: normalizePhone(values.phone),
    cityId: isShipping ? Number(values.cityId) : null,
    districtId: isShipping ? Number(values.districtId) : null,
    address: isShipping ? values.address.trim() : '',
    note: values.note.trim(),
  }
}
