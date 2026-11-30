import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { OrderDelivery } from '../../types/order'
import { formatPhone } from '../../utils/formatPhone'
import { DELIVERY_ICONS } from '../../constants/delivery'

type DeliveryDetailsProps = {
  delivery: OrderDelivery
  location: string
}

function DeliveryDetails({ delivery, location }: DeliveryDetailsProps) {
  const { t } = useTranslation()

  return (
    <div className="p-3 rounded-xl bg-page text-sm flex flex-col gap-1">
      <p className="flex items-center gap-2 font-medium">
        <FontAwesomeIcon icon={DELIVERY_ICONS[delivery.method]} className="text-primary" />
        {t(`delivery.${delivery.method}`)}
      </p>
      <p>
        {delivery.fullName} · {formatPhone(delivery.phone)}
      </p>
      {delivery.method === 'shipping' && (
        <p className="text-muted">
          {delivery.address}, {location}
        </p>
      )}
      {delivery.note && <p className="text-muted italic">"{delivery.note}"</p>}
    </div>
  )
}

export default DeliveryDetails