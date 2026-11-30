import { useTranslation } from 'react-i18next'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { faCircleCheck, faCircleXmark, faClock } from '@fortawesome/free-solid-svg-icons'
import type { OrderStatus } from '../../types/order'
import Badge from './Badge'
import type { BadgeTone } from './Badge'

const ORDER_STATUS_STYLES: Record<OrderStatus, { tone: BadgeTone; icon: IconDefinition }> = {
  pending: { tone: 'sand', icon: faClock },
  approved: { tone: 'mint', icon: faCircleCheck },
  cancelled: { tone: 'muted', icon: faCircleXmark },
}

type OrderStatusBadgeProps = {
  status: OrderStatus
}

function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  const { t } = useTranslation()
  const style = ORDER_STATUS_STYLES[status]

  return (
    <Badge tone={style.tone} icon={style.icon}>
      {t(`orderStatus.${status}`)}
    </Badge>
  )
}

export default OrderStatusBadge
