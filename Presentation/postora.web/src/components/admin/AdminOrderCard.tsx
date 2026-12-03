import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight, faCheck } from '@fortawesome/free-solid-svg-icons'
import type { AdminOrderView } from '../../types/order'
import { formatPrice } from '../../utils/formatPrice'
import { formatDate } from '../../utils/date'
import { canApproveOrder, canCancelOrder } from '../../utils/orderRules'
import { CATEGORY_ICONS, DEFAULT_CATEGORY_ICON } from '../../constants/categoryIcons'
import OrderStatusBadge from '../common/OrderStatusBadge'
import Button from '../common/Button'
import DeliveryDetails from '../orders/DeliveryDetails'

type AdminOrderCardProps = {
  order: AdminOrderView
  onApprove: (order: AdminOrderView) => void
  onCancel: (order: AdminOrderView) => void
}

function AdminOrderCard({ order, onApprove, onCancel }: AdminOrderCardProps) {
  const { t, i18n } = useTranslation()
  const categoryIcon = CATEGORY_ICONS[order.categoryIcon] ?? DEFAULT_CATEGORY_ICON
  const isPending = canApproveOrder(order) || canCancelOrder(order)

  return (
    <li className="p-4 sm:p-5 rounded-2xl bg-white border border-line flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex gap-4 flex-1 min-w-0">
          <div className="w-20 h-16 shrink-0 rounded-xl overflow-hidden bg-mint grid place-items-center text-xl text-primary">
            {order.listingPhoto ? (
              <img src={order.listingPhoto} alt="" className="w-full h-full object-cover" />
            ) : (
              <FontAwesomeIcon icon={categoryIcon} />
            )}
          </div>

          <div className="flex-1 min-w-0 flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <OrderStatusBadge status={order.status} />
              <span className="text-xs text-muted">
                {t('orders.orderNo', { id: order.id })} · {formatDate(order.createdDate, i18n.language)}
              </span>
            </div>
            <Link to={`/listings/${order.listingId}`} className="font-medium line-clamp-2 hover:underline">
              {order.listingTitle}
            </Link>
            <p className="flex flex-wrap items-center gap-x-2 text-sm text-muted">
              {t('orders.buyer', { name: order.buyerName })}
              <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
              {t('orders.seller', { name: order.sellerName })}
            </p>
          </div>
        </div>

        <p className="font-heading text-xl font-bold text-primary tabular-nums sm:text-right">
          {formatPrice(order.price)}
        </p>
      </div>

      <DeliveryDetails delivery={order.delivery} location={order.deliveryLocation} />

      {order.cancelReason && (
        <p className="p-3 rounded-xl bg-accent/10 text-sm text-accent">
          <strong>{t('adminOrders.cancelReason')}</strong> {order.cancelReason}
        </p>
      )}

      {isPending && (
        <div className="flex justify-end gap-2 pt-3 border-t border-line">
          {canCancelOrder(order) && (
            <Button variant="secondary" size="sm" onClick={() => onCancel(order)}>
              {t('adminOrders.cancel')}
            </Button>
          )}
          {canApproveOrder(order) && (
            <Button size="sm" onClick={() => onApprove(order)}>
              <FontAwesomeIcon icon={faCheck} />
              {t('adminOrders.approve')}
            </Button>
          )}
        </div>
      )}
    </li>
  )
}

export default AdminOrderCard